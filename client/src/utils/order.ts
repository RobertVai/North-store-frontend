import type { OrderStatus } from "../types/order";

const orderStatusLabels: Record<OrderStatus, string> = {
  PLACED: "Placed",
  PROCESSING: "Processing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

export const getOrderStatusLabel = (status: OrderStatus) => {
  return orderStatusLabels[status];
};

export const formatOrderDate = (date: string) => {
  return new Intl.DateTimeFormat("en-IE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};

export const formatOrderReference = (orderId: string) => {
  return orderId.slice(-8).toUpperCase();
};
