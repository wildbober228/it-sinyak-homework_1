import type { ReactNode } from "react";

import { observer } from "mobx-react-lite";

import styles from "./Button.module.css";

type ButtonProps = {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  ariaLabel?: string;
};

export const Button = observer(
  ({ children, onClick, disabled, ariaLabel }: ButtonProps) => {
    return (
      <button
        className={styles.button}
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    );
  },
);
