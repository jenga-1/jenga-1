import {
  PORTFOLIO,
} from "@/data/portfolio";

import {
  CommandCenterDialog,
} from "./command-center-dialog";

export function CommandCenter() {
  return (
    <CommandCenterDialog
      placeholder={
        PORTFOLIO.commandCenter
          .placeholder
      }
      commands={
        PORTFOLIO.commandCenter
          .commands
      }
    />
  );
}