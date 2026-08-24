import type {
  CreateOrderInput,
  Order,
  OrderResponse,
  OrdersResponse,
} from "../types/order";
import { apiClient } from "./apiClient";

export const createOrder = async (input: CreateOrderInput): Promise<Order> => {
  const response = await apiClient<OrderResponse>("/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(input),
  });

  return response.data;
};

export const getOrders = async (): Promise<Order[]> => {
  const response = await apiClient<OrdersResponse>("/orders");

  return response.data;
};

export const getOrderById = async (orderId: string): Promise<Order> => {
  const response = await apiClient<OrderResponse>(
    `/orders/${encodeURIComponent(orderId)}`,
  );

  return response.data;
};
