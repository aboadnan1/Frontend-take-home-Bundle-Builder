import { ReactNode } from "react";

export interface AccordionHeaderProps {
  step: number;
  totalSteps?: number;
  title: string;
  icon?: ReactNode;
  selectedCount?: number;
  className?: string;
}
