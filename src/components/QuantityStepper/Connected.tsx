import { memo, useCallback } from 'react';
import { QuantityStepper } from './Component';
import { useQuantity } from '../../hooks/useQuantity';
import { QuantityStepperProps } from './types';

export interface ConnectedQuantityStepperProps extends Omit<QuantityStepperProps, 'value' | 'onIncrement' | 'onDecrement' | 'onChange'> {
  productId: string;
  variantId?: string;
}

export const ConnectedQuantityStepper = memo(function ConnectedQuantityStepper({
  productId,
  variantId,
  min,
  max,
  step,
  label,
  disabled,
  className,
  ...props
}: ConnectedQuantityStepperProps) {
  const { value, increment, decrement, updateQuantity } = useQuantity({ productId, variantId });

  const handleChange = useCallback(
    (quantity: number) => {
      if (min !== undefined && quantity < min) {
        updateQuantity(min);
        return;
      }
      if (max !== undefined && quantity > max) {
        updateQuantity(max);
        return;
      }
      updateQuantity(quantity);
    },
    [min, max, updateQuantity]
  );

  return (
    <QuantityStepper
      value={value}
      onIncrement={increment}
      onDecrement={decrement}
      onChange={handleChange}
      min={min}
      max={max}
      step={step}
      label={label}
      disabled={disabled}
      className={className}
      {...props}
    />
  );
});
