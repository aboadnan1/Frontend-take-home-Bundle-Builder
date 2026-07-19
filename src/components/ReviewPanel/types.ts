import { ReactNode } from 'react';
import { ReviewGroup, Totals } from '../../utils/review';

export interface ReviewPanelProps {
  title?: string;
  description?: string;
  groups: ReviewGroup[];
  totals: Totals;
  shippingLabel: string;
  guaranteeText: string;
  financingText: string;
  savingsText?: string;
  checkoutLabel: string;
  saveLabel: string;
  onCheckout: () => void;
  onSave: () => void;
  children?: ReactNode;
}
