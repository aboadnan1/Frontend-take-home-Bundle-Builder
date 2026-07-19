import { memo } from 'react';
import { PriceProps } from './types';
import { formatCurrency as formatCurrencyUtil } from '../../utils/review';

export const Price = memo(function Price({ amount, compareAt, currency = 'USD', className = '' }: PriceProps) {
  return (
    <div className={`flex flex-wrap items-baseline gap-2 ${className}`}>
      <span className="text-lg font-semibold text-slate-900">{formatCurrencyUtil(amount, currency)}</span>
      {compareAt !== undefined && compareAt > amount ? (
        <span className="text-sm text-slate-500 line-through">{formatCurrencyUtil(compareAt, currency)}</span>
      ) : null}
    </div>
  );
});
