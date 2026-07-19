import { ChangeEvent, memo, useCallback } from 'react';
import { QuantityStepperProps } from './types';

export const QuantityStepper = memo(function QuantityStepper({
  value,
  onIncrement,
  onDecrement,
  onChange,
  min = 0,
  max,
  disabled = false,
  label,
  className = '',
  step = 1,
  decrementLabel = 'Decrease quantity',
  incrementLabel = 'Increase quantity',
}: QuantityStepperProps) {
  const handleInputChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const parsedValue = Number(event.target.value);
      if (Number.isNaN(parsedValue)) {
        return;
      }
      if (onChange) {
        onChange(parsedValue);
      }
    },
    [onChange]
  );

  return (
    <div className={`inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-1 py-1 ${className}`}>
      <button
        type="button"
        onClick={onDecrement}
        disabled={disabled || value <= min}
        aria-label={decrementLabel}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        −
      </button>
      <div className="flex items-center gap-2">
        {label ? <span className="sr-only">{label}</span> : null}
        <input
          type="number"
          className="w-14 border-none bg-transparent text-center text-sm font-semibold text-slate-900 outline-none focus:ring-0"
          value={value}
          min={min}
          max={max}
          step={step}
          onChange={handleInputChange}
          aria-label={label ?? 'Quantity'}
          disabled={disabled}
        />
      </div>
      <button
        type="button"
        onClick={onIncrement}
        disabled={disabled || (max !== undefined && value >= max)}
        aria-label={incrementLabel}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-50 text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
});
