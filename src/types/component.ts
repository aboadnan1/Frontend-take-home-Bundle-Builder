import { ReactNode } from "react";

export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

export interface ButtonProps extends BaseComponentProps {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}
