import { ReviewItem } from "../../types/review";
import { ReactNode } from "react";

export interface SummaryItemProps {
  item: ReviewItem;
  quantityControl?: ReactNode;
  priceLabel?: string;
  className?: string;
}
