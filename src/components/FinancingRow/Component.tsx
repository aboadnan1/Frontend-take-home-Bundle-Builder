import { memo } from 'react';
import { FinancingRowProps } from './types';

export const FinancingRow = memo(function FinancingRow({ text, className = '' }: FinancingRowProps) {
  return (
    <div className={`rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-600 ${className}`}>
      {text}
    </div>
  );
});
