import { Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";

export const CONTACT_ICONS = {
  mail: Mail,
  github: SiGithub,
} as const;

export type ContactIconName =
  keyof typeof CONTACT_ICONS;