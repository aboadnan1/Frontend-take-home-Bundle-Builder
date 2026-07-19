import { memo, useContext, useEffect, useRef, useState } from 'react';
import { AccordionContentProps } from './types';
import { AccordionItemContext } from '../Accordion/Component';

export const AccordionContent = memo(function AccordionContent({ children, className = '' }: AccordionContentProps) {
  const itemContext = useContext(AccordionItemContext);
  if (!itemContext) {
    throw new Error('AccordionContent must be used within an AccordionItem');
  }

  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState<'0px' | string>('0px');

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    setMaxHeight(itemContext.isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
  }, [itemContext.isOpen, children]);

  return (
    <div
      id={itemContext.contentId}
      role="region"
      aria-labelledby={itemContext.headerId}
      className={`overflow-hidden transition-[max-height] duration-300 ${className}`}
      style={{ maxHeight }}
      aria-hidden={!itemContext.isOpen}
    >
      <div ref={contentRef} className="px-5 pb-5 pt-0">
        {children}
      </div>
    </div>
  );
});
