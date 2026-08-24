import { z } from "zod";

const orderItemSchema = z
  .object({
    productId: z.string().trim().min(1).max(100),
    color: z.string().trim().min(1).max(80),
    size: z.string().trim().min(1).max(30),
    quantity: z.number().int().min(1).max(20),
  })
  .strict();

export const createOrderSchema = z
  .object({
    firstName: z.string().trim().min(1).max(50),
    lastName: z.string().trim().min(1).max(50),

    email: z.string().trim().email().max(254),

    phone: z.string().trim().min(6).max(30),

    address: z.string().trim().min(5).max(150),
    city: z.string().trim().min(2).max(80),
    postalCode: z.string().trim().min(3).max(20),
    country: z.string().trim().min(2).max(80),

    items: z.array(orderItemSchema).min(1).max(50),
  })
  .strict()
  .superRefine((order, context) => {
    const itemKeys = new Set<string>();

    order.items.forEach((item, index) => {
      const itemKey = `${item.productId}\u0000${item.color}\u0000${item.size}`;

      if (itemKeys.has(itemKey)) {
        context.addIssue({
          code: "custom",
          message: "Duplicate cart item.",
          path: ["items", index],
        });
      }

      itemKeys.add(itemKey);
    });
  });

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
