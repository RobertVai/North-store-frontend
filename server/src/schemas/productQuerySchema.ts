import { z } from "zod";

const stringArraySchema = z.preprocess((value) => {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}, z.array(z.string()));

const productLineSchema = z.enum([
  "Core",
  "Transit",
  "Field",
  "Studio",
  "Axis",
]);

const productLineArraySchema = z.preprocess((value) => {
  if (value === undefined) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}, z.array(productLineSchema));

export const productQuerySchema = z.object({
  search: z.string().trim().min(1).max(100).optional(),

  category: z.enum(["sneakers", "clothing", "accessories"]).optional(),

  sort: z
    .enum(["featured", "newest", "price-low", "price-high"])
    .optional()
    .default("featured"),

  new: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => value === "true"),

  size: stringArraySchema,

  color: stringArraySchema,

  line: productLineArraySchema,
});

export type ProductQuery = z.infer<typeof productQuerySchema>;
