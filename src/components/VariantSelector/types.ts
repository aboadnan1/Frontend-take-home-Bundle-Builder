import { Variant } from '../../types/product';

export interface VariantSelectorProps {
  variants: Variant[];
  activeVariantId?: string;
  onChange: (variantId: string) => void;
  label?: string;
  className?: string;
}
