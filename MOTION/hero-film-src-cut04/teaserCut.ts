/**
 * EVORK teaser, cut 04. Built on "Mechanical Revelation" (MOTION/).
 *
 * THE MUSIC CUT. The track is 3:55. The film uses its last 32 seconds,
 * 3:19.85 to 3:51.9, because that stretch is a complete trailer arc by itself:
 *   one huge hit (3:20.0) · a quiet breath (3:22.5 to 3:27) · a second hit (3:27.2)
 *   · a third hit (3:32.7) · the groove (3:34.5) · the peak (3:44) · the final
 *   hit (3:49.0) and a natural tail to silence. No music edit needed.
 *
 * Tempo there is 132.45 BPM: one beat = 0.453 s = 13.59 frames at 30 fps.
 * Beat k lands on audio time 204.06 + 0.453 k. B(k) gives its film frame.
 * Every cut below sits on a beat or a half beat.
 *
 * The story is the brand's own scale: fiber, weave, garment, work.
 */
import type { Shot } from "./timeline";

export const AUDIO_START = 199.85; // seconds into the track where the film starts
export const TEASER_TOTAL = 962; // 32.07 s
export const B = (k: number) => Math.round(126.3 + 13.59 * k);

export type Super = { at: number; dur: number; index?: string; text: string; size?: number };
type Cut = { at: number } & Omit<Shot, "dur">;

const CUTS: Cut[] = [
  // RULE (since cut 02): no image comes back. Each clip plays in one continuous
  // block, each photograph appears once (a closer crop right after it is the same moment).
  // CUT 04, final polish (02/12): the slow yarn take is gone from the opening, the two
  // static figures (rain, seated) are out, nothing sits on a blurred orange backdrop any
  // more (every image is full bleed), video punch-ins stay under 2x so they hold sharp.

  // ---------- 1. FIBER. A cut on every beat or two, even in the quiet bars. ----------
  { at: 0, src: "BLACK" },
  { at: B(-9), src: "c_fiber.mp4", start: 0.3, rate: 0.7, zoom: [1.7, 1.2], focus: [45, 50], kick: true, snap: true },
  { at: B(-5), src: "E04_SLEEVE.jpg", zoom: [1.45, 1.1], focus: [30, 62], pan: [-7, 4], snap: true },
  { at: B(-3), src: "EVK_05_FABRIC_ARCHITECTURE.png", zoom: [1.35, 1.08], focus: [50, 45], pan: [5, 0], snap: true },
  { at: B(-1), src: "c_fabric.mp4", start: 0.3, rate: 1.3, zoom: [1.05, 1.2], focus: [50, 55] },
  { at: B(1), src: "c_stitch.mp4", start: 0.3, rate: 1.2, zoom: [1.0, 1.12], focus: [43, 45], snap: true },
  { at: B(3), src: "c_stitch.mp4", start: 1.38, rate: 1.2, zoom: [1.75, 1.9], focus: [45, 50] },
  { at: B(5), src: "c_zip.mp4", start: 0.4, rate: 1.8, zoom: [1.05, 1.2], focus: [50, 45], snap: true },
  { at: B(6), src: "c_zip.mp4", start: 1.24, rate: 1.8, zoom: [1.7, 1.85], focus: [50, 45] },

  // ---------- 2. WEAVE. On the hit, the whole weaving take in a second and a half. ----------
  { at: B(7), src: "c_yarn_weave.mp4", start: 0.0, rate: 3.05, zoom: [1.3, 1.0], focus: [50, 55], kick: true, snap: true },
  { at: B(10), src: "E03_ZIP_HANDS.jpg", zoom: [1.5, 1.05], focus: [74, 60], pan: [6, 0], snap: true },
  { at: B(12), src: "c_boots.mp4", start: 0.3, rate: 1.3, zoom: [1.0, 1.1], focus: [50, 62], snap: true },
  { at: B(13), src: "c_boots.mp4", start: 0.91, rate: 1.3, zoom: [1.6, 1.7], focus: [55, 70] },
  { at: B(14), src: "E02_BACK_FLASH.jpg", zoom: [1.55, 1.08], focus: [68, 40], pan: [0, 6], snap: true },
  { at: B(15), src: "E10_RAIL.jpg", zoom: [1.4, 1.06], focus: [62, 45], pan: [-8, 0], snap: true },
  { at: B(17), src: "F_WIRE.png", zoom: [1.2, 1.0], focus: [69, 50], snap: true, hud: { label: "object (01)", sub: "evk_01 · mesh", box: [58, 1, 22, 97] } },
  { at: B(18), src: "c_wire_chrome.mp4", start: 0.0, rate: 2.4, zoom: [1.0, 1.08], focus: [80, 50] },

  // ---------- 3. GARMENT. The mesh is woven into cloth, in one take. ----------
  { at: B(19), src: "c_wire_weave.mp4", start: 0.0, rate: 1.0, zoom: [1.0, 1.08], focus: [69, 48], kick: true },
  { at: B(22), src: "c_wire_weave.mp4", start: 1.36, rate: 1.0, zoom: [1.85, 1.95], focus: [69, 44] },
  { at: B(23), src: "c_wire_weave.mp4", start: 1.9, rate: 1.9, zoom: [1.0, 1.06], focus: [69, 50], kick: true },

  // ---------- 4. WORK. Moving shots answered by photographs. ----------
  { at: B(25), src: "c_offshore.mp4", start: 1.0, rate: 1.2, zoom: [1.0, 1.06], focus: [28, 45], whipIn: true },
  { at: B(27), src: "c_offshore.mp4", start: 2.09, rate: 1.2, zoom: [1.8, 1.9], focus: [28, 36] },
  { at: B(28), src: "c_plant.mp4", start: 0.6, rate: 1.3, zoom: [1.0, 1.08], focus: [28, 50], vx: 43, whipIn: true },
  { at: B(30), src: "c_stair.mp4", start: 0.6, rate: 1.6, zoom: [1.05, 1.2], focus: [50, 40], snap: true },
  { at: B(31), src: "c_stair.mp4", start: 1.33, rate: 1.6, zoom: [1.7, 1.8], focus: [50, 62] },
  { at: B(32), src: "E07_MOTION.jpg", zoom: [1.4, 1.05], focus: [82, 55], pan: [-10, 0], snap: true },
  { at: B(33), src: "S_TEAM.jpg", zoom: [1.35, 1.08], focus: [50, 45], pan: [0, 5], snap: true },
  { at: B(34), src: "c_xray_figure.mp4", start: 2.1, rate: 1.0, zoom: [1.0, 1.06], focus: [73, 45], kick: true },
  { at: B(36), src: "c_xray_figure.mp4", start: 3.0, rate: 1.0, zoom: [1.9, 2.0], focus: [74, 42] },
  // the monument: two full beats on the silhouette
  { at: B(37), src: "E06_SILHOUETTE.jpg", zoom: [1.7, 1.1], focus: [25, 45], vx: 50, snap: true },
  { at: B(39), src: "E09_STILL_LIFE.jpg", zoom: [1.5, 1.05], focus: [38, 55], pan: [7, 0], snap: true },
  { at: B(40), src: "PANELS", panels: ["S_ALT_FRONT.png", "S_ALT_ANGLE.png", "S_ALT_BACK.png"], zoom: [1.0, 1.03], focus: [50, 50] },
  { at: B(42), src: "S_FOUR.png", zoom: [1.45, 1.02], focus: [50, 50], snap: true },

  // ---------- 5. THE PEAK. Campaign photographs, full bleed. ----------
  { at: B(44), src: "E01_LOW_ANGLE.jpg", zoom: [1.55, 1.0], focus: [50, 30], kick: true, snap: true },
  { at: B(45.5), src: "E08_NAVY.jpg", zoom: [1.35, 1.05], focus: [82, 45], pan: [8, 0], snap: true },
  { at: B(46.5), src: "E08_NAVY.jpg", zoom: [2.4, 2.25], focus: [84, 28], snap: true },
  { at: B(47), src: "PANELS", panels: ["S_SHIRT.png", "S_TROUSERS.png", "S_OUTERWEAR.jpg"], zoom: [1.0, 1.03], focus: [50, 50], kick: true },
  { at: B(49), src: "S_BEAM.jpg", zoom: [1.4, 1.08], focus: [66, 45], pan: [-6, 0], snap: true },
  { at: B(50), src: "F_HALFTONE.png", zoom: [1.5, 1.3], focus: [73, 35], snap: true },
  { at: B(50.5), src: "F_XRAY_SHIFT.png", zoom: [1.3, 1.05], focus: [73, 50], snap: true },
  { at: B(51), src: "F_SCAN.png", zoom: [1.25, 1.05], focus: [75, 50], snap: true },
  // two details side by side: the label, the boots
  { at: B(51.5), src: "PANELS", panels: ["S_BRANDED.png", "S_BOOTS.png"], panelFocus: ["52% 10%", "50% 96%"], zoom: [1.0, 1.03], focus: [50, 50] },
  { at: B(53), src: "P_BLACK_FRONT.png", zoom: [2.0, 1.0], focus: [50, 38], snap: true, kick: true },

  // ---------- 6. Final hit: the name. ----------
  { at: B(55), src: "END" },
];

export const TEASER_SHOTS: (Shot & { at: number })[] = CUTS.map((c, i) => ({
  ...c,
  dur: (CUTS[i + 1]?.at ?? TEASER_TOTAL) - c.at,
}));

/** Supers: the scale of the brand, one word per hit. Sentence case, no claims. */
export const SUPERS: Super[] = [
  { at: B(-9) + 6, dur: B(-5) - B(-9) - 6, index: "01", text: "Fiber" },
  { at: B(-3) + 2, dur: B(1) - B(-3) - 2, text: "It starts with the material.", size: 64 },
  { at: B(7) + 3, dur: B(10) - B(7) - 3, index: "02", text: "Weave" },
  { at: B(19) + 3, dur: B(22) - B(19) - 3, index: "03", text: "Garment" },
  { at: B(25), dur: B(27) - B(25), index: "04", text: "Work" },
];
