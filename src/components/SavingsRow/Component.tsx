import { memo } from 'react';
import { SavingsRowProps } from './types';

export const SavingsRow = memo(function SavingsRow({ text, className = '' }: SavingsRowProps) {
  return (
    <div className={`rounded-3xl border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-900 ${className}`}>
      {text}
    </div>
  );
});
