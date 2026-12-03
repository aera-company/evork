/**
 * EVORK hero loop (for the landing). Calm on purpose.
 *
 * The hero plays forever under a headline and a menu. Decision of 02/12: the
 * fast cut is too much there and moves to the teaser (src/timeline.ts, with
 * soundtrack). The hero keeps one idea, told slowly: yarn becomes weave, the
 * weave becomes the garment, the garment goes to work.
 *
 * Four long shots, long eased dissolves (the last one back into the first), slow pushes. Subjects stay on the right
 * so the lockup has the left side to itself.
 */
import type { Shot } from "./timeline";

/** frames of dissolve between consecutive shots */
export const HERO_FADE = 22;

export const HERO_SHOTS: Shot[] = [
  // yarns cross and close into cloth
  { src: "c_yarn_weave.mp4", dur: 92, start: 0.0, rate: 1.35, zoom: [1.12, 1.0], focus: [50, 50], dim: 0.9 },
  // the mesh is woven into the garment, almost in real time
  { src: "c_wire_weave.mp4", dur: 132, start: 0.0, rate: 0.95, zoom: [1.0, 1.07], focus: [69, 48] },
  // the worker walks into the light
  { src: "c_xray_figure.mp4", dur: 84, start: 2.1, rate: 0.75, zoom: [1.0, 1.06], focus: [73, 45] },
  // and into the plant (mirrored so the figure stays on the right)
  { src: "c_plant.mp4", dur: 96, start: 0.4, rate: 0.9, zoom: [1.0, 1.06], focus: [28, 50], flip: true, vx: 57 },
];

/**
 * The loop has no seam: the first shot starts HERO_FADE frames in, and its opening frames
 * are laid over the end of the last shot as one more dissolve. The last frame of the file
 * is therefore the frame just before the first one.
 */
export const HERO_TOTAL = HERO_SHOTS.reduce((n, s) => n + s.dur, 0) - HERO_FADE * HERO_SHOTS.length;
