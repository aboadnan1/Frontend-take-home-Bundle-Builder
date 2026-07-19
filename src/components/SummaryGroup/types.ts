import { ReactNode } from 'react';
import { ReviewItem } from '../../types/review';

export interface SummaryGroupProps {
  title: string;
  items: ReviewItem[];
  renderQuantityControl?: (item: ReviewItem) => ReactNode;
  className?: string;
}
