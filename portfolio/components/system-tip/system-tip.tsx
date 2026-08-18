import { PORTFOLIO } from "@/data/portfolio";

import { SystemTipClient } from "@/components/system-tip/system-tip-client";

export function SystemTip() {
  return <SystemTipClient tip={PORTFOLIO.systemTip} />;
}
