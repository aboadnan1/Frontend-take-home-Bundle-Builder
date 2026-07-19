import { useCallback, useMemo } from 'react';
import { BuilderProvider, useBuilderState, useBuilderDispatch } from './context';
import { Accordion, AccordionItem, AccordionHeader, AccordionContent } from './components/Accordion';
import { ProductCard } from './components/ProductCard';
import { VariantSelector } from './components/VariantSelector';
import { ConnectedQuantityStepper } from './components/QuantityStepper';
import { ReviewPanel } from './components/ReviewPanel';
import { Button } from './components/Button';
import { formatCurrency } from './utils/review';
import { builderActions } from './reducers/actions';
import { getActiveVariantId, getQuantityKey } from './utils/builder';
import { useReview } from './hooks/useReview';
import { savePersistedBuilderState } from './utils/storage';
import { Product } from './types';

const steps = [
  { id: 'cameras', title: 'Choose your cameras', icon: '📷' },
  { id: 'plan', title: 'Choose your plan', icon: '🛡️' },
  { id: 'sensors', title: 'Choose your sensors', icon: '📡' },
  { id: 'accessories', title: 'Add extra protection', icon: '🔌' },
];

function AppContent() {
  const state = useBuilderState();
  const dispatch = useBuilderDispatch();

  const productsByCategory = useMemo(() => {
    return state.products.reduce<Record<string, Product[]>>((acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    }, {});
  }, [state.products]);

  const handleAccordionChange = useCallback(
    (id: string) => {
      if (!id) {
        return;
      }
      const activeIndex = steps.findIndex((step) => step.id === id);
      if (activeIndex !== -1) {
        dispatch(builderActions.setCurrentStep(activeIndex + 1));
      }
    },
    [dispatch]
  );

  const { groups, totals, selectedCountForCategory } = useReview();

  const accordionPanels = useMemo(
    () =>
      steps.map((step, index) => {
        const categoryProducts = productsByCategory[step.id] ?? [];
        const selectedCount = selectedCountForCategory(step.id);

        return (
          <AccordionItem key={step.id} id={step.id}>
            <AccordionHeader
              step={index + 1}
              totalSteps={steps.length}
              title={step.title}
              icon={<span>{step.icon}</span>}
              selectedCount={selectedCount}
            />
            <AccordionContent>
              <div className="space-y-5">
                {categoryProducts.map((product) => {
                  const selectedVariantId = getActiveVariantId(product, state.selectedVariants);
                  const isSelected = product.variants?.length
                    ? product.variants.some((variant) => (state.quantities[getQuantityKey(product.id, variant.id)] ?? 0) > 0)
                    : (state.quantities[getQuantityKey(product.id)] ?? 0) > 0;

                  const variantControl = product.variants?.length
                    ? (
                        <VariantSelector
                          variants={product.variants}
                          activeVariantId={selectedVariantId}
                          onChange={(variantId) => dispatch(builderActions.selectVariant(product.id, variantId))}
                          label={`Select a variant for ${product.title}`}
                        />
                      )
                    : undefined;

                  const quantityControl = (
                    <ConnectedQuantityStepper
                      productId={product.id}
                      variantId={selectedVariantId}
                      label={`Quantity for ${product.title}`}
                    />
                  );

                  return (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selected={isSelected}
                      variantControl={variantControl}
                      quantityControl={quantityControl}
                    />
                  );
                })}
              </div>
              {index < steps.length - 1 ? (
                <div className="mt-6 flex justify-end">
                  <Button
                    type="button"
                    onClick={() => dispatch(builderActions.setCurrentStep(index + 2))}
                  >
                    Next: {steps[index + 1].title}
                  </Button>
                </div>
              ) : null}
            </AccordionContent>
          </AccordionItem>
        );
      }),
    [productsByCategory, selectedCountForCategory, state.selectedVariants, state.quantities, dispatch]
  );

  const handleCheckout = useCallback(() => {
    alert('Checkout placeholder');
  }, []);

  const handleSaveForLater = useCallback(() => {
    savePersistedBuilderState({
      currentStep: state.currentStep,
      selectedVariants: state.selectedVariants,
      quantities: state.quantities,
    });
    alert('Your system configuration has been saved for later.');
  }, [state.currentStep, state.selectedVariants, state.quantities]);

  const selectedStep = useMemo(
    () => steps[Math.max(0, Math.min(state.currentStep - 1, steps.length - 1))],
    [state.currentStep]
  );

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.9fr_1fr] lg:items-start">
        <section className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-slate-500">Bundle Builder</p>
            <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Create the perfect security system</h1>
          </div>

          <Accordion activeId={selectedStep.id} onChange={handleAccordionChange}>
            {accordionPanels}
          </Accordion>
        </section>

        <section>
          <ReviewPanel
            groups={groups}
            totals={totals}
            shippingLabel="Shipping included"
            guaranteeText="Satisfaction guaranteed or your money back."
            financingText="Financing available for 6 months at 0% APR."
            savingsText={`Save ${formatCurrency(totals.savings)} on your system.`}
            checkoutLabel="Checkout"
            saveLabel="Save my system for later"
            onCheckout={handleCheckout}
            onSave={handleSaveForLater}
          />
        </section>
      </div>
    </main>
  );
}

export function App() {
  return (
    <BuilderProvider>
      <AppContent />
    </BuilderProvider>
  );
}
