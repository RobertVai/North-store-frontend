import type { Prisma } from "../generated/prisma/client.js";

import { prisma } from "../config/database.js";
import type { CreateOrderInput } from "../schemas/orderSchema.js";

const FREE_SHIPPING_THRESHOLD_IN_CENTS = 15000;
const STANDARD_SHIPPING_IN_CENTS = 990;

export class OrderServiceError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);

    this.name = "OrderServiceError";
    this.statusCode = statusCode;
  }
}

const orderInclude = {
  items: {
    orderBy: {
      createdAt: "asc",
    },
  },
} satisfies Prisma.OrderInclude;

const variantInclude = {
  product: {
    include: {
      images: {
        orderBy: {
          position: "asc",
        },

        take: 1,
      },
    },
  },
} satisfies Prisma.ProductVariantInclude;

type ResolvedVariant = Prisma.ProductVariantGetPayload<{
  include: typeof variantInclude;
}>;

type PreparedOrderItem = {
  variant: ResolvedVariant;
  quantity: number;
};

const createVariantKey = (productId: string, color: string, size: string) => {
  return `${productId}\u0000${color}\u0000${size}`;
};

export const createOrder = async (userId: string, input: CreateOrderInput) => {
  return prisma.$transaction(async (transaction) => {
    const variants = await transaction.productVariant.findMany({
      where: {
        isActive: true,
        product: {
          isActive: true,
        },
        OR: input.items.map((item) => ({
          productId: item.productId,
          colorName: item.color,
          size: item.size,
        })),
      },
      include: variantInclude,
    });

    const variantsBySelection = new Map(
      variants.map((variant) => [
        createVariantKey(
          variant.productId,
          variant.colorName,
          variant.size,
        ),
        variant,
      ]),
    );

    const preparedItems: PreparedOrderItem[] = input.items.map((item) => {
      const variant = variantsBySelection.get(
        createVariantKey(item.productId, item.color, item.size),
      );

      if (!variant) {
        throw new OrderServiceError(
          "One of the selected product variants is no longer available.",
          404,
        );
      }

      if (variant.stock < item.quantity) {
        throw new OrderServiceError(
          `${variant.product.name}: only ${variant.stock} item(s) available for ${variant.colorName} / ${variant.size}.`,
          409,
        );
      }

      return {
        variant,
        quantity: item.quantity,
      };
    });

    const subtotalInCents = preparedItems.reduce(
      (total, item) =>
        total + item.variant.product.priceInCents * item.quantity,
      0,
    );

    const shippingInCents =
      subtotalInCents >= FREE_SHIPPING_THRESHOLD_IN_CENTS
        ? 0
        : STANDARD_SHIPPING_IN_CENTS;

    const totalInCents = subtotalInCents + shippingInCents;

    for (const item of preparedItems) {
      const stockUpdate = await transaction.productVariant.updateMany({
        where: {
          id: item.variant.id,
          stock: {
            gte: item.quantity,
          },
        },

        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      });

      if (stockUpdate.count !== 1) {
        throw new OrderServiceError(
          `${item.variant.product.name}: stock changed before checkout. Please review your cart and try again.`,
          409,
        );
      }
    }

    return transaction.order.create({
      data: {
        userId,

        firstName: input.firstName,
        lastName: input.lastName,
        email: input.email,
        phone: input.phone,

        address: input.address,
        city: input.city,
        postalCode: input.postalCode,
        country: input.country,

        subtotalInCents,
        shippingInCents,
        totalInCents,

        items: {
          create: preparedItems.map(({ variant, quantity }) => ({
            productId: variant.product.id,
            variantId: variant.id,

            productName: variant.product.name,
            productSlug: variant.product.slug,
            imageUrl: variant.product.images[0]?.url ?? null,

            sku: variant.sku,
            colorName: variant.colorName,
            size: variant.size,

            unitPriceInCents: variant.product.priceInCents,

            quantity,

            totalInCents: variant.product.priceInCents * quantity,
          })),
        },
      },

      include: orderInclude,
    });
  });
};

export const getOrdersByUserId = (userId: string) =>
  prisma.order.findMany({
    where: {
      userId,
    },

    include: orderInclude,

    orderBy: {
      createdAt: "desc",
    },
  });

export const getOrderById = async (userId: string, orderId: string) => {
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId,
    },

    include: orderInclude,
  });

  if (!order) {
    throw new OrderServiceError("Order not found.", 404);
  }

  return order;
};
