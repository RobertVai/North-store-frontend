import type { NextFunction, RequestHandler, Response } from "express";
import { createOrderSchema } from "../schemas/orderSchema.js";
import {
  createOrder,
  getOrderById,
  getOrdersByUserId,
  OrderServiceError,
} from "../services/orderService.js";

const handleOrderError = (
  error: unknown,
  response: Response,
  next: NextFunction,
) => {
  if (error instanceof OrderServiceError) {
    response.status(error.statusCode).json({
      error: {
        message: error.message,
      },
    });

    return;
  }

  next(error);
};

export const createOrderController: RequestHandler = async (
  request,
  response,
  next,
) => {
  try {
    const result = createOrderSchema.safeParse(request.body);

    if (!result.success) {
      response.status(400).json({
        error: {
          message: "Invalid order data.",
          details: result.error.flatten(),
        },
      });

      return;
    }

    const order = await createOrder(request.authUser!.id, result.data);

    response.status(201).json({
      data: order,
    });
  } catch (error) {
    handleOrderError(error, response, next);
  }
};

export const getOrdersController: RequestHandler = async (
  request,
  response,
  next,
) => {
  try {
    const orders = await getOrdersByUserId(request.authUser!.id);

    response.status(200).json({
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderController: RequestHandler<{
  orderId: string;
}> = async (request, response, next) => {
  try {
    const order = await getOrderById(
      request.authUser!.id,
      request.params.orderId,
    );

    response.status(200).json({
      data: order,
    });
  } catch (error) {
    handleOrderError(error, response, next);
  }
};
