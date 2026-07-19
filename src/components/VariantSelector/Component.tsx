import { KeyboardEvent, memo, useCallback, useId, useRef } from 'react';
import { VariantSelectorProps } from './types';
import { formatCurrency } from '../../utils/review';

export const VariantSelector = memo(function VariantSelector({
  variants,
  activeVariantId,
  onChange,
  label = 'Variant selector',
  className = '',
}: VariantSelectorProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const key = event.key;
      let nextIndex = index;

      if (key === 'ArrowRight' || key === 'ArrowDown') {
        nextIndex = (index + 1) % variants.length;
        event.preventDefault();
      } else if (key === 'ArrowLeft' || key === 'ArrowUp') {
        nextIndex = (index - 1 + variants.length) % variants.length;
        event.preventDefault();
      } else if (key === 'Enter' || key === ' ') {
        event.preventDefault();
        const variant = variants[index];
        if (variant) {
          onChange(variant.id);
          buttonRefs.current[index]?.focus();
        }
        return;
      } else {
        return;
      }

      const variant = variants[nextIndex];
      if (variant) {
        onChange(variant.id);
        buttonRefs.current[nextIndex]?.focus();
      }
    },
    [onChange, variants]
  );

  const labelId = useId();

  return (
    <div className={`space-y-3 ${className}`}>
      <div id={labelId} className="text-sm font-medium text-slate-600">
        {label}
      </div>
      <div role="radiogroup" aria-labelledby={labelId} className="grid gap-3 sm:grid-cols-2">
        {variants.map((variant, index) => {
          const isActive = variant.id === activeVariantId;
          return (
            <button
              key={variant.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              tabIndex={isActive ? 0 : -1}
              ref={(element) => {
                buttonRefs.current[index] = element;
              }}
              onClick={() => onChange(variant.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`group flex items-center gap-3 rounded-3xl border px-4 py-3 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                isActive
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-200 bg-white text-slate-900 hover:border-slate-900 hover:bg-slate-50'
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100">
                <img src={variant.thumbnail} alt={variant.label} className="h-7 w-7 object-contain" />
              </div>
              <div>
                <div className="text-sm font-semibold">{variant.label}</div>
                <div className="text-xs text-slate-500">{formatCurrency(variant.price)}</div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
});
