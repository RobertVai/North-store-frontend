import type { RequestHandler } from "express";
import { productQuerySchema } from "../schemas/productQuerySchema.js";
import { getProductBySlug, getProducts } from "../services/productService.js";

export const getAllProducts: RequestHandler = async (request, response) => {
  const queryResult = productQuerySchema.safeParse(request.query);

  if (!queryResult.success) {
    response.status(400).json({
      error: {
        message: "Invalid product filters.",
        details: queryResult.error.flatten(),
      },
    });

    return;
  }

  const products = await getProducts(queryResult.data);

  response.status(200).json({
    data: products,
    meta: {
      count: products.length,
    },
  });
};

export const getProduct: RequestHandler<{
  slug: string;
}> = async (request, response) => {
  const { slug } = request.params;

  const product = await getProductBySlug(slug);

  if (!product) {
    response.status(404).json({
      error: {
        message: "Product not found.",
      },
    });

    return;
  }

  response.status(200).json({
    data: product,
  });
};
