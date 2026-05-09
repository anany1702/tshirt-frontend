export interface CartItem {
  id: string; // This will be the variant ID
  name: string;
  price: number;
  quantity: number;
  size: string;
  color: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  base_price: number;
  variants: Variant[];
}

export interface Variant {
  id: string;
  size: string;
  color: string;
  price: number;
  sku: string;
}
