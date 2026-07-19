import { memo, useCallback } from 'react';
import { ReviewPanelProps } from './types';
import { SummaryGroup } from '../SummaryGroup';
import { ShippingRow } from '../ShippingRow';
import { GuaranteeBadge } from '../GuaranteeBadge';
import { FinancingRow } from '../FinancingRow';
import { SavingsRow } from '../SavingsRow';
import { CheckoutSection } from '../CheckoutSection';
import { SaveForLater } from '../SaveForLater';
import { formatCurrency } from '../../utils/review';
import { ConnectedQuantityStepper } from '../QuantityStepper';
import { ReviewItem } from '../../types/review';

export const ReviewPanel = memo(function ReviewPanel({
  title = 'Your security system',
  description,
  groups,
  totals,
  shippingLabel,
  guaranteeText,
  financingText,
  savingsText,
  checkoutLabel,
  saveLabel,
  onCheckout,
  onSave,
  children,
}: ReviewPanelProps) {
  const titleId = 'review-panel-title';

  const renderQuantityControl = useCallback(
    (item: ReviewItem) => (
      <ConnectedQuantityStepper
        key={`qty-${item.productId}-${item.variantId ?? 'base'}`}
        productId={item.productId}
        variantId={item.variantId}
        label={`Quantity for ${item.title}`}
      />
    ),
    []
  );

  return (
    <aside aria-labelledby={titleId} className="space-y-6 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="space-y-2">
        <h2 id={titleId} className="text-2xl font-semibold text-slate-900">{title}</h2>
        {description ? <p className="text-sm text-slate-500">{description}</p> : null}
      </div>

      <div className="space-y-6">
        {groups.map((group) => (
          <SummaryGroup
            key={group.category}
            title={group.title}
            items={group.items}
            renderQuantityControl={renderQuantityControl}
          />
        ))}
      </div>

      {children}

      <div className="space-y-4 rounded-3xl bg-slate-50 p-5">
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Compare subtotal</span>
          <span>{formatCurrency(totals.compareSubtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-500">
          <span>Discount</span>
          <span>{formatCurrency(totals.savings)}</span>
        </div>
        <ShippingRow label={shippingLabel} amount={totals.shipping === 0 ? undefined : formatCurrency(totals.shipping)} />
        <GuaranteeBadge text={guaranteeText} />
        <FinancingRow text={financingText} />
        {savingsText ? <SavingsRow text={savingsText} /> : null}
        <div className="space-y-2">
          <p className="text-sm text-slate-500">Grand total</p>
          <p className="text-lg font-semibold text-slate-900">{formatCurrency(totals.grandTotal)}</p>
        </div>
        <CheckoutSection label={checkoutLabel} onCheckout={onCheckout} />
        <SaveForLater label={saveLabel} onSave={onSave} />
      </div>
    </aside>
  );
});
