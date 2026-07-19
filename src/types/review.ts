import { Category } from "./product";

export interface ReviewItem {
  productId: string;
  variantId?: string;
  category: Category;
  title: string;
  variantLabel?: string;
  thumbnail?: string;
  price: number;
  quantity: number;
  comparePrice?: number;
}
