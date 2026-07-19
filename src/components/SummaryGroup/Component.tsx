import { memo } from 'react';
import { SummaryGroupProps } from './types';
import { SummaryItem } from '../SummaryItem';

export const SummaryGroup = memo(function SummaryGroup({
  title,
  items,
  renderQuantityControl,
  className = '',
}: SummaryGroupProps) {
  return (
    <section className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold text-slate-900">{title}</h3>
        <span className="text-sm text-slate-500">{items.length} items</span>
      </div>
      <div className="space-y-4">
        {items.map((item) => (
          <SummaryItem
            key={`${item.productId}-${item.variantId ?? 'base'}`}
            item={item}
            quantityControl={renderQuantityControl?.(item)}
          />
        ))}
      </div>
    </section>
  );
});
