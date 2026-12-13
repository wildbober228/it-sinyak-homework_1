import type { ReactNode } from "react";

export type RouterProps = {
  children: ReactNode;
};

export type LinkProps = {
  to: string;
  className: string;
  children: ReactNode;
};

export type RedirectProps = {
  to: string;
};
