import { ReviewItem } from '../types/review';
import { Product } from '../types/product';
import { getQuantityKey } from './builder';

export const categoryTitles: Record<string, string> = {
  cameras: 'Cameras',
  plan: 'Plan',
  sensors: 'Sensors',
  accessories: 'Accessories',
};

export interface ReviewGroup {
  category: string;
  title: string;
  items: ReviewItem[];
}

export interface Totals {
  subtotal: number;
  compareSubtotal: number;
  savings: number;
  shipping: number;
  grandTotal: number;
}

const categoryOrder = ['cameras', 'plan', 'sensors', 'accessories'];

export function groupReviewItems(items: ReviewItem[]): ReviewGroup[] {
  const groups = categoryOrder.map((category) => ({
    category,
    title: categoryTitles[category] ?? category,
    items: [] as ReviewItem[],
  }));

  const groupMap = new Map(groups.map((group) => [group.category, group]));

  items.forEach((item) => {
    const group = groupMap.get(item.category);
    if (group) {
      group.items.push(item);
    }
  });

  return groups.filter((group) => group.items.length > 0);
}

export function buildReviewItems(
  products: Product[],
  quantities: Record<string, number>
): ReviewItem[] {
  return products.flatMap((product) => {
    if (product.variants?.length) {
      return product.variants
        .flatMap((variant) => {
          const quantity = quantities[getQuantityKey(product.id, variant.id)] ?? 0;
          if (quantity <= 0) {
            return [];
          }
          const item: ReviewItem = {
            productId: product.id,
            variantId: variant.id,
            category: product.category,
            title: product.title,
            variantLabel: variant.label,
            thumbnail: variant.thumbnail,
            price: variant.price,
            quantity,
            comparePrice: product.comparePrice,
          };
          return [item];
        });
    }

    const quantity = quantities[getQuantityKey(product.id)] ?? 0;
    if (quantity <= 0) {
      return [];
    }

    return [
      {
        productId: product.id,
        category: product.category,
        title: product.title,
        variantLabel: undefined,
        thumbnail: product.image,
        price: product.price ?? 0,
        quantity,
        comparePrice: product.comparePrice,
      } as ReviewItem,
    ];
  });
}

export function calculateTotals(items: ReviewItem[], shipping = 0): Totals {
  const { subtotal, compareSubtotal } = items.reduce(
    (totals, item) => {
      const itemSubtotal = item.price * item.quantity;
      return {
        subtotal: totals.subtotal + itemSubtotal,
        compareSubtotal: totals.compareSubtotal + (item.comparePrice ?? item.price) * item.quantity,
      };
    },
    { subtotal: 0, compareSubtotal: 0 }
  );

  const savings = Math.max(0, compareSubtotal - subtotal);
  const grandTotal = subtotal + shipping;

  return {
    subtotal,
    compareSubtotal,
    savings,
    shipping,
    grandTotal,
  };
}

export function formatCurrency(amount: number, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}
