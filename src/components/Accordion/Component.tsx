import { createContext, memo, useCallback, useMemo, useState } from 'react';
import { AccordionProps } from './types';

interface AccordionContextValue {
  activeId: string | null;
  onToggle: (id: string) => void;
}

interface AccordionItemContextValue {
  id: string;
  isOpen: boolean;
  onToggle: () => void;
  headerId: string;
  contentId: string;
}

export const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);
export const AccordionItemContext = createContext<AccordionItemContextValue | undefined>(undefined);

export const Accordion = memo(function Accordion({ children, defaultActiveId = '', activeId, onChange, className = '' }: AccordionProps) {
  const [internalActiveId, setInternalActiveId] = useState<string>(defaultActiveId);

  const controlled = activeId !== undefined;
  const currentActiveId = controlled ? activeId : internalActiveId;

  const handleToggle = useCallback(
    (id: string) => {
      const nextActiveId = currentActiveId === id ? '' : id;
      if (!controlled) {
        setInternalActiveId(nextActiveId);
      }
      if (onChange) {
        onChange(nextActiveId);
      }
    },
    [controlled, currentActiveId, onChange]
  );

  const contextValue = useMemo(
    () => ({ activeId: currentActiveId, onToggle: handleToggle }),
    [currentActiveId, handleToggle]
  );

  return (
    <AccordionContext.Provider value={contextValue}>
      <div className={`space-y-4 ${className}`}>{children}</div>
    </AccordionContext.Provider>
  );
});
