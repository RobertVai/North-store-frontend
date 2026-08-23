import type { RequestHandler } from "express";
import { getCategories } from "../services/categoryService.js";

export const getAllCategories: RequestHandler = async (_request, response) => {
  const categories = await getCategories();

  response.status(200).json({
    data: categories.map((category) => ({
      id: category.id,
      name: category.name,
      slug: category.slug,
      productCount: category._count.products,
    })),
  });
};
