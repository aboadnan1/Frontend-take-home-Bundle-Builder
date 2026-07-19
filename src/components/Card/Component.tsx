import { memo } from 'react';
import { CardProps } from './types';

export const Card = memo(function Card({ children, title, description, className = '', as = 'div' }: CardProps) {
  const Element = as;

  return (
    <Element className={`overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm ${className}`}>
      {title || description ? (
        <div className="space-y-1 border-b border-slate-200 px-5 py-4">
          {title ? <h2 className="text-lg font-semibold text-slate-900">{title}</h2> : null}
          {description ? <p className="text-sm text-slate-500">{description}</p> : null}
        </div>
      ) : null}
      <div className="p-5">{children}</div>
    </Element>
  );
});
