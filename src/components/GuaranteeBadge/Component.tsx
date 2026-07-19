import { memo } from 'react';
import { GuaranteeBadgeProps } from './types';

export const GuaranteeBadge = memo(function GuaranteeBadge({ text, className = '' }: GuaranteeBadgeProps) {
  return (
    <div className={`rounded-3xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-800 ${className}`}>
      {text}
    </div>
  );
});
