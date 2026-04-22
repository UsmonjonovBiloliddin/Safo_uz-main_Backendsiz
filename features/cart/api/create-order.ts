import { CartItem } from "../model/types";

type CreateOrderPayload = {
  items: CartItem[];
  name: string;
  phone: string;
  address: string;
};

export async function createOrder(payload: CreateOrderPayload) {
  // Hozir demo API (fake)
  await new Promise((res) => setTimeout(res, 1200));

  return {
    success: true,
    orderId: Math.floor(Math.random() * 100000),
  };
}