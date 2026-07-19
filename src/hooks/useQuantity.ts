import { useCallback, useMemo } from 'react';
import { useBuilderDispatch, useBuilderState } from '../context';
import { builderActions } from '../reducers/actions';
import { getQuantityKey } from '../utils/builder';

export interface UseQuantityOptions {
  productId: string;
  variantId?: string;
}

export function useQuantity({ productId, variantId }: UseQuantityOptions) {
  const state = useBuilderState();
  const dispatch = useBuilderDispatch();

  const selectedVariantId = variantId ?? state.selectedVariants[productId];
  const key = useMemo(() => getQuantityKey(productId, selectedVariantId), [productId, selectedVariantId]);
  const value = state.quantities[key] ?? 0;

  const increment = useCallback(() => {
    dispatch(builderActions.incrementQuantity(key));
  }, [dispatch, key]);

  const decrement = useCallback(() => {
    dispatch(builderActions.decrementQuantity(key));
  }, [dispatch, key]);

  const updateQuantity = useCallback(
    (quantity: number) => {
      if (quantity < 0) {
        dispatch(builderActions.updateQuantity(key, 0));
        return;
      }
      dispatch(builderActions.updateQuantity(key, quantity));
    },
    [dispatch, key]
  );

  return {
    value,
    key,
    increment,
    decrement,
    updateQuantity,
  };
}
