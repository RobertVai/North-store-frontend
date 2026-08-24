import type { Prisma, ProductLine } from "../generated/prisma/client.js";
import { prisma } from "../config/database.js";
import type { ProductQuery } from "../schemas/productQuerySchema.js";

const lineLabels = {
  CORE: "Core",
  TRANSIT: "Transit",
  FIELD: "Field",
  STUDIO: "Studio",
  AXIS: "Axis",
} as const;

const lineValues: Record<ProductQuery["line"][number], ProductLine> = {
  Core: "CORE",
  Transit: "TRANSIT",
  Field: "FIELD",
  Studio: "STUDIO",
  Axis: "AXIS",
};

const productInclude = {
  category: true,

  images: {
    orderBy: {
      position: "asc",
    },
  },

  variants: {
    where: {
      isActive: true,
    },

    orderBy: [
      {
        colorName: "asc",
      },
      {
        size: "asc",
      },
    ],
  },
} satisfies Prisma.ProductInclude;

type ProductWithRelations = Prisma.ProductGetPayload<{
  include: typeof productInclude;
}>;

const formatProduct = (product: ProductWithRelations) => {
  const colorsMap = new Map<
    string,
    {
      name: string;
      hex: string;
    }
  >();

  const sizes = new Set<string>();

  let stock = 0;

  product.variants.forEach((variant) => {
    colorsMap.set(variant.colorName, {
      name: variant.colorName,
      hex: variant.colorHex,
    });

    sizes.add(variant.size);

    stock += variant.stock;
  });

  return {
    id: product.id,
    name: product.name,
    slug: product.slug,

    category: product.category.name,
    line: lineLabels[product.line],

    description: product.description,

    price: product.priceInCents / 100,

    previousPrice:
      product.previousPriceInCents !== null
        ? product.previousPriceInCents / 100
        : null,

    images: product.images.map((image) => image.url),

    colors: Array.from(colorsMap.values()),

    sizes: Array.from(sizes),

    stock,

    badge: product.badge,
    isNew: product.isNew,

    variants: product.variants.map((variant) => ({
      id: variant.id,
      sku: variant.sku,

      size: variant.size,

      color: {
        name: variant.colorName,
        hex: variant.colorHex,
      },

      stock: variant.stock,
    })),

    createdAt: product.createdAt.toISOString(),
  };
};

const getOrderBy = (
  sort: ProductQuery["sort"],
): Prisma.ProductOrderByWithRelationInput => {
  switch (sort) {
    case "newest":
      return {
        createdAt: "desc",
      };

    case "price-low":
      return {
        priceInCents: "asc",
      };

    case "price-high":
      return {
        priceInCents: "desc",
      };

    default:
      return {
        createdAt: "asc",
      };
  }
};

export const getProducts = async (query: ProductQuery) => {
  const where: Prisma.ProductWhereInput = {
    isActive: true,
  };

  if (query.search) {
    where.OR = [
      {
        name: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        description: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        slug: {
          contains: query.search,
          mode: "insensitive",
        },
      },
      {
        category: {
          name: {
            contains: query.search,
            mode: "insensitive",
          },
        },
      },
      {
        variants: {
          some: {
            isActive: true,
            colorName: {
              contains: query.search,
              mode: "insensitive",
            },
          },
        },
      },
    ];
  }

  if (query.category) {
    where.category = {
      slug: query.category,
    };
  }

  if (query.new) {
    where.isNew = true;
  }

  const variantFilter: Prisma.ProductVariantWhereInput = {
    isActive: true,
  };

  if (query.size.length > 0) {
    variantFilter.size = {
      in: query.size,
    };
  }

  if (query.color.length > 0) {
    variantFilter.colorName = {
      in: query.color,
    };
  }

  if (query.size.length > 0 || query.color.length > 0) {
    where.variants = {
      some: variantFilter,
    };
  }

  if (query.line.length > 0) {
    where.line = {
      in: query.line.map((line) => lineValues[line]),
    };
  }

  const products = await prisma.product.findMany({
    where,

    include: productInclude,

    orderBy: getOrderBy(query.sort),
  });

  return products.map(formatProduct);
};

export const getProductBySlug = async (slug: string) => {
  const product = await prisma.product.findFirst({
    where: {
      slug,
      isActive: true,
    },

    include: productInclude,
  });

  if (!product) {
    return null;
  }

  return formatProduct(product);
};
