export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  priceCents: number;
  stock: number;
};
export type OrderInput = {
  customer: { name: string; email: string; address: string };
  items: { productId: number; quantity: number }[];
  confirmed: boolean;
};
export type OrderResult = { id: string; totalCents: number; itemCount: number; message: string };
