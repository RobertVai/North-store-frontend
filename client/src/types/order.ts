export type OrderStatus =
  | "PLACED"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export type OrderItem = {
  id: string;
  productId: string;
  variantId: string;
  productName: string;
  productSlug: string;
  imageUrl: string | null;
  sku: string;
  colorName: string;
  size: string;
  unitPriceInCents: number;
  quantity: number;
  totalInCents: number;
  orderId: string;
  createdAt: string;
};

export type Order = {
  id: string;
  status: OrderStatus;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  subtotalInCents: number;
  shippingInCents: number;
  totalInCents: number;
  userId: string;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
};

export type CreateOrderInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  items: {
    productId: string;
    color: string;
    size: string;
    quantity: number;
  }[];
};

export type OrderResponse = {
  data: Order;
};

export type OrdersResponse = {
  data: Order[];
};
