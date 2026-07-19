import { Product } from '../types/product';

export const getQuantityKey = (productId: string, variantId?: string) =>
  variantId ? `${productId}::${variantId}` : productId;

export const buildSelectedVariants = (products: Product[]) =>
  products.reduce<Record<string, string>>((acc, product) => {
    if (product.variants?.length) {
      const defaultVariant = product.variants.find((variant) => variant.id === product.defaultVariant);
      acc[product.id] = defaultVariant?.id ?? product.variants[0].id;
    }
    return acc;
  }, {});

export const getActiveVariantId = (product: Product, selectedVariants: Record<string, string>) => {
  if (!product.variants?.length) {
    return undefined;
  }

  const selectedVariantId = selectedVariants[product.id];
  const defaultVariantId = product.defaultVariant;
  const selectedVariant = product.variants.find((variant) => variant.id === selectedVariantId);
  if (selectedVariant) {
    return selectedVariant.id;
  }

  const defaultVariant = product.variants.find((variant) => variant.id === defaultVariantId);
  return defaultVariant?.id ?? product.variants[0].id;
};

export const buildQuantities = (products: Product[]) =>
  products.reduce<Record<string, number>>((acc, product) => {
    if (product.variants?.length) {
      product.variants.forEach((variant) => {
        acc[getQuantityKey(product.id, variant.id)] = variant.quantity ?? 0;
      });
    } else {
      acc[getQuantityKey(product.id)] = product.defaultQuantity ?? 0;
    }
    return acc;
  }, {});

export const clampQuantity = (quantity: number) => Math.max(0, quantity);
