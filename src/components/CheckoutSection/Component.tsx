import { memo } from 'react';
import { CheckoutSectionProps } from './types';
import { Button } from '../Button';

export const CheckoutSection = memo(function CheckoutSection({ label, onCheckout, className = '' }: CheckoutSectionProps) {
  return (
    <div className={`flex w-full justify-center ${className}`}>
      <Button type="button" onClick={onCheckout} fullWidth>
        {label}
      </Button>
    </div>
  );
});
