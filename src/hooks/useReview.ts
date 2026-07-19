import { useCallback, useMemo } from 'react';
import { useBuilderState } from '../context';
import { buildReviewItems, calculateTotals, groupReviewItems } from '../utils/review';

export function useReview() {
  const state = useBuilderState();

  const reviewItems = useMemo(
    () => buildReviewItems(state.products, state.quantities),
    [state.products, state.quantities]
  );

  const groups = useMemo(() => groupReviewItems(reviewItems), [reviewItems]);

  const totals = useMemo(() => calculateTotals(reviewItems, 0), [reviewItems]);

  const selectedCountsByCategory = useMemo(() => {
    const categoryProductMap = new Map<string, Set<string>>();

    reviewItems.forEach((item) => {
      const products = categoryProductMap.get(item.category) ?? new Set<string>();
      products.add(item.productId);
      categoryProductMap.set(item.category, products);
    });

    return Array.from(categoryProductMap.entries()).reduce<Record<string, number>>((counts, [category, products]) => {
      counts[category] = products.size;
      return counts;
    }, {});
  }, [reviewItems]);

  const selectedCountForCategory = useCallback(
    (category: string) => selectedCountsByCategory[category] ?? 0,
    [selectedCountsByCategory]
  );

  return {
    reviewItems,
    groups,
    totals,
    selectedCountForCategory,
  };
}
