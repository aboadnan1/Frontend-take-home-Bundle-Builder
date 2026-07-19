import { ReactNode } from "react";
import { Product } from "../../types/product";

export interface ProductCardProps {
  product: Product;
  selected?: boolean;
  disabled?: boolean;
  variantControl?: ReactNode;
  quantityControl?: ReactNode;
  className?: string;
}
