import {
  AudioLines,
  ChartNoAxesCombined,
  TvMinimalPlay,
} from "lucide-react";

export const PROJECT_ICONS = {
  music: AudioLines,
  streaming: TvMinimalPlay,
  finance: ChartNoAxesCombined,
} as const;

export type ProjectIconName =
  keyof typeof PROJECT_ICONS;