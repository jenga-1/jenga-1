import { PORTFOLIO } from "@/data/portfolio";

import { BootScreenClient } from "./boot-screen-client";

export function BootScreen() {
  return <BootScreenClient boot={PORTFOLIO.boot} />;
}
