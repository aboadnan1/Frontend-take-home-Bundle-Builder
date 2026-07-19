import { ReactNode } from 'react';

export interface AccordionProps {
  children: ReactNode;
  defaultActiveId?: string;
  activeId?: string;
  onChange?: (id: string) => void;
  className?: string;
}
