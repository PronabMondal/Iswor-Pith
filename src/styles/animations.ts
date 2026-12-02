export type RevealDirection = "up" | "down" | "left" | "right" | "none";

export interface AnimationPreset {
  durationMs: number;
  delayMs: number;
  distancePx: number;
}

export const DEFAULT_REVEAL_PRESET: AnimationPreset = {
  durationMs: 400,
  delayMs: 0,
  distancePx: 16,
};
