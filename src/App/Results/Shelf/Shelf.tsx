import { Rack } from "~/App/Results/components/Rack/Rack";
import { observer } from "~/libs/state/state";

import { Cassette } from "./Cassette/Cassette";
import { DvdCase } from "./DvdCase/DvdCase";
import { usePresenter } from "./logic/usePresenter";
import { RentalCard } from "./RentalCard/RentalCard";

export const Shelf = observer(() => {
  const {
    className,
    isUpdating,
    isDvdShelf,
    listClassName,
    label,
    items,
    pulledOut,
  } = usePresenter();

  const cases = isDvdShelf
    ? items.map((item) => (
        <DvdCase
          key={item.show.id}
          show={item.show}
          isPulledOut={item.isPulledOut}
          onPullOut={item.pullOut}
          onChoose={item.choose}
        />
      ))
    : items.map((item) => (
        <Cassette
          key={item.show.id}
          show={item.show}
          isPulledOut={item.isPulledOut}
          onPullOut={item.pullOut}
          onChoose={item.choose}
        />
      ));

  return (
    <div className={className} aria-busy={isUpdating}>
      <Rack>
        <ul className={listClassName} aria-label={label}>
          {cases}
        </ul>
      </Rack>
      {pulledOut && <RentalCard key={pulledOut.id} show={pulledOut} />}
    </div>
  );
});
