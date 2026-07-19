export type Category = "cameras" | "plan" | "sensors" | "accessories";

export interface Variant {
  id: string;
  label: string;
  thumbnail: string;
  price: number;
  quantity: number;
}

export interface Product {
  id: string;
  category: Category;
  title: string;
  description?: string;
  image?: string;
  price?: number;
  comparePrice?: number;
  badge?: string;
  learnMore?: string;
  variants?: Variant[];
  defaultVariant?: string;
  defaultQuantity?: number;
}
