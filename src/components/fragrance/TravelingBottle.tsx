import { ViewTransition, type ComponentProps } from "react";
import { Bottle } from "@/components/Bottle";
import "./travel.css";

/**
 * A bottle that glides from its tile into the hero of its page. React matches the two by name,
 * so a page may hold only one of these per scent. Browsers without view transitions just switch pages.
 */
export function TravelingBottle(props: ComponentProps<typeof Bottle>) {
  return (
    <ViewTransition name={`bottle-${props.slug}`} share="bottle-travel" default="none">
      <Bottle {...props} />
    </ViewTransition>
  );
}
