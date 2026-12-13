import { FavoriteStar } from "~/App/components/FavoriteStar/FavoriteStar";
import { observer } from "~/libs/state/state";

import type { FavoriteToggleProps } from "./logic/usePresenter";
import { usePresenter } from "./logic/usePresenter";

export const FavoriteToggle = observer(({ show }: FavoriteToggleProps) => {
  const { isActive, isBusy, label, toggle } = usePresenter({ show });

  return (
    <FavoriteStar
      isActive={isActive}
      isBusy={isBusy}
      label={label}
      onToggle={toggle}
    />
  );
});
