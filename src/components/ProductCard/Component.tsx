import { memo } from 'react';
import { ProductCardProps } from './types';
import { Badge } from '../Badge';
import { Price } from '../Price';

export const ProductCard = memo(function ProductCard({
  product,
  selected = false,
  disabled = false,
  variantControl,
  quantityControl,
  className = '',
}: ProductCardProps) {
  const hasComparePrice = product.comparePrice !== undefined && product.price !== undefined && product.comparePrice > product.price;
  const rootClasses = [
    'overflow-hidden rounded-[28px] border bg-white shadow-sm transition',
    selected ? 'border-slate-900 ring-2 ring-slate-900/10' : 'border-slate-200',
    disabled ? 'opacity-60 pointer-events-none' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={rootClasses} aria-disabled={disabled}>
      <div className="space-y-5 p-5">
        {product.badge ? (
          <Badge variant="default" className="self-start">{product.badge}</Badge>
        ) : null}

        {product.image ? (
          <div className="overflow-hidden rounded-3xl bg-slate-100">
            <img src={product.image} alt={product.title} className="h-44 w-full object-cover object-center" />
          </div>
        ) : null}

        <div className="space-y-3">
          <div className="flex flex-col gap-2">
            <h3 className="text-xl font-semibold text-slate-900">{product.title}</h3>
            {product.description ? (
              <p className="text-sm leading-6 text-slate-600">{product.description}</p>
            ) : null}
          </div>

          {product.learnMore ? (
            <a href={product.learnMore} className="text-sm font-medium text-slate-900 transition hover:text-slate-700">
              Learn more
            </a>
          ) : null}

          <div className="space-y-4">
            {variantControl ? <div>{variantControl}</div> : null}
            {quantityControl ? <div>{quantityControl}</div> : null}
          </div>

          {product.price !== undefined ? (
            <div className="pt-2">
              <Price amount={product.price} compareAt={hasComparePrice ? product.comparePrice : undefined} />
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
});
