import { memo, useContext } from 'react';
import { AccordionHeaderProps } from './types';
import { AccordionItemContext } from '../Accordion/Component';

export const AccordionHeader = memo(function AccordionHeader({
  step,
  totalSteps = 4,
  title,
  icon,
  selectedCount,
  className = '',
}: AccordionHeaderProps) {
  const itemContext = useContext(AccordionItemContext);
  if (!itemContext) {
    throw new Error('AccordionHeader must be used within an AccordionItem');
  }

  return (
    <button
      id={itemContext.headerId}
      type="button"
      onClick={itemContext.onToggle}
      className={`w-full px-5 py-5 text-left outline-none transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-900 ${className}`}
      aria-expanded={itemContext.isOpen}
      aria-controls={itemContext.contentId}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-100 text-slate-900">
            {icon}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
              Step {step} of {totalSteps}
            </p>
            <h3 className="mt-2 text-lg font-semibold text-slate-900">{title}</h3>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {typeof selectedCount === 'number' ? (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
              {selectedCount} selected
            </span>
          ) : null}
          <span
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition-transform ${
              itemContext.isOpen ? 'rotate-180' : ''
            }`}
          >
            <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </span>
        </div>
      </div>
    </button>
  );
});
