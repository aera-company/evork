import type { Shot } from "../timeline";
import { B } from "./grid";

type Cut = { at: number; end?: number } & Omit<Shot, "dur">;

/** Plain shots. Scenes with their own choreography are in Scenes.tsx and sit between these. */
const CUTS: Cut[] = [
  // 1. MATERIAL SCIENCE
  { at: 0, src: "c_fiber.mp4", start: 0.2, rate: 0.75, zoom: [2.0, 1.5], focus: [45, 50] },
  { at: B(-19), src: "c_fiber.mp4", start: 1.6, rate: 0.75, zoom: [1.35, 1.12], focus: [55, 50], kick: true, snap: true },
  { at: B(-16), src: "c_fiber.mp4", start: 2.65, rate: 0.9, zoom: [1.85, 1.7], focus: [40, 55], snap: true },
  { at: B(-15), src: "c_yarn_weave.mp4", start: 0, rate: 1.35, zoom: [1.35, 1.12], focus: [50, 50], kick: true, snap: true },
  { at: B(-11), src: "c_yarn_weave.mp4", start: 2.45, rate: 1.6, zoom: [1.15, 1.0], focus: [50, 55], snap: true },
  // 2. ENGINEERING
  { at: B(-9), src: "c_wire_chrome.mp4", start: 0, rate: 0.85, zoom: [1.35, 1.0], focus: [73, 45], vx: 78, kick: true, snap: true },
  { at: B(-7), src: "c_wire_weave.mp4", start: 0, rate: 1.15, zoom: [1.0, 1.06], focus: [69, 48], vx: 77, kick: true },
  { at: B(-4), src: "c_wire_weave.mp4", start: 1.56, rate: 1.15, zoom: [1.85, 1.95], focus: [69, 46], vx: 79 },
  { at: B(-3), src: "c_wire_weave.mp4", start: 2.1, rate: 1.15, zoom: [1.0, 1.05], focus: [69, 50], vx: 77 },
  { at: B(-0.5), src: "c_stitch.mp4", start: 0.4, rate: 1.3, zoom: [1.05, 1.18], focus: [43, 45], snap: true },
  { at: B(0.5), src: "c_zip.mp4", start: 0.5, rate: 1.8, zoom: [1.05, 1.2], focus: [50, 45], snap: true, end: B(1.5) },
  // 4. HUMAN + OFFSHORE
  { at: B(27), src: "AERIAL" },
  { at: B(29), src: "c_offshore.mp4", start: 1.0, rate: 1.1, zoom: [1.0, 1.08], focus: [28, 45] },
  { at: B(30), src: "c_boots.mp4", start: 0.3, rate: 1.3, zoom: [1.0, 1.1], focus: [50, 62], snap: true },
  { at: B(31), src: "c_plant.mp4", start: 0.6, rate: 1.3, zoom: [1.0, 1.1], focus: [28, 50], vx: 43, whipIn: true },
  { at: B(33), src: "c_stair.mp4", start: 0.6, rate: 1.6, zoom: [1.05, 1.2], focus: [50, 40], snap: true },
  { at: B(34), src: "c_xray_figure.mp4", start: 2.4, rate: 1.0, zoom: [1.12, 1.0], focus: [73, 45], vx: 87, snap: true, end: B(35.5) },
];

export const SHOTS05: (Shot & { at: number })[] = CUTS.map((c, i) => {
  const { end, ...rest } = c;
  return { ...rest, dur: (end ?? CUTS[i + 1].at) - c.at };
});
