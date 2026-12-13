import type { ReactNode } from "react";

import { observer } from "~/libs/state/state";

import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

export const Button = observer(
  ({
    children,
    type = "button",
    onClick,
    disabled,
    ariaLabel,
  }: ButtonProps) => {
    return (
      <button
        className={styles.button}
        type={type}
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    );
  },
);
