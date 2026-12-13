import { useTranslation } from "~/libs/i18n/i18n";

export type NoSignalProps = {
  message: string;
  onRetry: () => void;
};

type NoSignalViewModel = {
  title: string;
  text: string;
  retryLabel: string;
  retry: () => void;
};

export const usePresenter = ({
  message,
  onRetry,
}: NoSignalProps): NoSignalViewModel => {
  const { t } = useTranslation();

  return {
    title: t("noSignal.title"),
    text: message,
    retryLabel: t("noSignal.retry"),
    retry: onRetry,
  };
};
