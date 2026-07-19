import { memo } from 'react';
import { ShippingRowProps } from './types';

export const ShippingRow = memo(function ShippingRow({ label, amount, className = '' }: ShippingRowProps) {
  return (
    <div className={`flex items-center justify-between rounded-3xl bg-white px-4 py-3 text-sm ${className}`}>
      <span className="text-slate-600">{label}</span>
      <span className="font-semibold text-slate-900">{amount ?? 'Included'}</span>
    </div>
  );
});
