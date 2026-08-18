import {
  Cpu,
  FolderOpen,
  Mail,
  SquareTerminal,
  UserRound,
} from "lucide-react";

import {
  SiGithub,
} from "react-icons/si";

export const COMMAND_ICONS = {
  user: UserRound,
  projects: FolderOpen,
  stack: Cpu,
  terminal: SquareTerminal,
  github: SiGithub,
  contact: Mail,
} as const;

export type CommandIconName =
  keyof typeof COMMAND_ICONS;