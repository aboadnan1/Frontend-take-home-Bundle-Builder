import { memo } from 'react';
import { SummaryItemProps } from './types';
import { formatCurrency } from '../../utils/review';

export const SummaryItem = memo(function SummaryItem({ item, quantityControl, priceLabel, className = '' }: SummaryItemProps) {
  const displayPrice = priceLabel ?? (item.price !== undefined ? formatCurrency(item.price) : '–');

  return (
    <div className={`flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 ${className}`}>
      <div className="flex items-center gap-4">
        {item.thumbnail ? (
          <img src={item.thumbnail} alt={item.variantLabel ?? item.title} className="h-16 w-16 rounded-3xl object-cover" />
        ) : (
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-slate-100 text-slate-500">N/A</div>
        )}
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold text-slate-900">{item.title}</div>
          {item.variantLabel ? <p className="text-sm text-slate-500">{item.variantLabel}</p> : null}
        </div>
        <div className="text-right text-sm font-semibold text-slate-900">{displayPrice}</div>
      </div>
      <div>{quantityControl}</div>
    </div>
  );
});
