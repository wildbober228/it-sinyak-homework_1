import { observer } from "~/libs/state/state";

import type { ToastProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

export const Toast = observer(({ toast }: ToastProps) => {
  const { className, text } = usePresenter({ toast });

  return <li className={className}>{text}</li>;
});
