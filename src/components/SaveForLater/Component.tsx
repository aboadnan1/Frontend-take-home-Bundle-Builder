import { memo } from 'react';
import { SaveForLaterProps } from './types';

export const SaveForLater = memo(function SaveForLater({ label, onSave, className = '' }: SaveForLaterProps) {
  return (
    <button type="button" onClick={onSave} className={`text-sm font-medium text-slate-900 underline-offset-4 hover:underline ${className}`}>
      {label}
    </button>
  );
});
