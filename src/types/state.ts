import { Product } from './product';

export interface BuilderState {
  currentStep: number;
  products: Product[];
  selectedVariants: Record<string, string>;
  quantities: Record<string, number>;
}

export interface PersistedBuilderState {
  currentStep: number;
  selectedVariants: Record<string, string>;
  quantities: Record<string, number>;
}

export type QuantityKey = string;
