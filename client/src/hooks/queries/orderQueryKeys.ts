export const orderQueryKeys = {
  all: ["orders"] as const,
  list: ["orders", "list"] as const,
  detail: (orderId: string) => ["orders", "detail", orderId] as const,
};
