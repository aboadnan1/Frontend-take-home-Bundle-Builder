import { memo, useContext } from 'react';
import { AccordionItemProps } from './types';
import { AccordionContext, AccordionItemContext } from '../Accordion/Component';

export const AccordionItem = memo(function AccordionItem({ id, children, className = '' }: AccordionItemProps) {
  const context = useContext(AccordionContext);
  if (!context) {
    throw new Error('AccordionItem must be used within an Accordion');
  }

  const isOpen = context.activeId === id;
  const onToggle = () => context.onToggle(id);
  const headerId = `accordion-header-${id}`;
  const contentId = `accordion-content-${id}`;

  return (
    <AccordionItemContext.Provider value={{ id, isOpen, onToggle, headerId, contentId }}>
      <section className={`overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm ${className}`} aria-labelledby={headerId}>
        {children}
      </section>
    </AccordionItemContext.Provider>
  );
});
