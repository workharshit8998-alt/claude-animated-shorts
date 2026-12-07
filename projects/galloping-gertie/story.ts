/** Galloping Gertie production timeline.
 * Provisional frame map at 30 fps for the approved expanded narration.
 * Lock all exact cue points against voice/words.json before audio production.
 */
export const FPS = 30;
export const WIDTH = 1440;
export const HEIGHT = 2560;
export const TOTAL_SECONDS = 60;
export const TOTAL_FRAMES = FPS * TOTAL_SECONDS;

export type Light = "day" | "golden";
export type Beat = {
  id: number;
  name: string;
  start: number;
  end: number;
  light: Light;
  camera: "glide" | "track" | "push" | "pullback" | "macro";
  focus: "bridge" | "engineer" | "photographer" | "water" | "analogy";
  description: string;
};

export const SHOTS: Beat[] = [
  { id: 1, name: "Hook — the dancing bridge", start: 0, end: 150, light: "day", camera: "glide", focus: "bridge", description: "Wide 3/4 bridge reveal; roadway begins a visible torsional roll; glide toward the moving span." },
  { id: 2, name: "The opening", start: 150, end: 330, light: "day", camera: "track", focus: "engineer", description: "1940 waterfront establishing view; engineer enters with rolled blueprint." },
  { id: 3, name: "The strange movement", start: 330, end: 510, light: "day", camera: "track", focus: "bridge", description: "Side view makes the deck's twisting motion clear; photographer reacts." },
  { id: 4, name: "Galloping Gertie", start: 510, end: 660, light: "day", camera: "push", focus: "photographer", description: "Photographer raises vintage camera; move through the lens toward the bridge." },
  { id: 5, name: "The investigation", start: 660, end: 900, light: "day", camera: "macro", focus: "engineer", description: "Blueprint insert, engineer's concerned expression, then structural detail of deck and cables." },
  { id: 6, name: "The wind and twisting", start: 900, end: 1170, light: "day", camera: "track", focus: "bridge", description: "Wind sweeps across the narrows; torsional oscillation grows; controlled dutch roll." },
  { id: 7, name: "The collapse", start: 1170, end: 1380, light: "day", camera: "pullback", focus: "water", description: "Wide geographic view of structural failure and collapse into water; no graphic imagery." },
  { id: 8, name: "The physics analogy", start: 1380, end: 1650, light: "golden", camera: "macro", focus: "analogy", description: "A swing receives rhythmic pushes; transition to airflow interacting with a flexible bridge model." },
  { id: 9, name: "The lesson", start: 1650, end: 1800, light: "golden", camera: "pullback", focus: "bridge", description: "Engineer and photographer look across the water; final slow crane/pull-out." },
];

export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const smootherstep = (v: number) => {
  const t = clamp01(v);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export const beatAt = (frame: number): Beat =>
  SHOTS.find((shot) => frame >= shot.start && frame < shot.end) ?? SHOTS[SHOTS.length - 1];

export const beatProgress = (frame: number, beat = beatAt(frame)) =>
  clamp01((frame - beat.start) / Math.max(1, beat.end - beat.start));

/** Camera cue helper: interpolate from A to B with the skill's smoothstep glide. */
export const glideVector = (a: [number, number, number], b: [number, number, number], t: number): [number, number, number] => {
  const k = smootherstep(t);
  return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
};
