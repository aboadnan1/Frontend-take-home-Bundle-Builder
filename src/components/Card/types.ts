import { ReactNode } from "react";

export interface CardProps {
  children: ReactNode;
  title?: string;
  description?: string;
  className?: string;
  as?: "article" | "section" | "div";
}
