/**
 * EVORK teaser cut (was hero cut 06). Fast, made to carry a soundtrack.
 * The landing hero uses the calm loop in src/hero.ts instead (decision of 02/12).
 * Edit this file to recut: nothing here costs credits.
 *
 * What the HUMAN reference film does (41 s, ~48 cuts) and this cut follows:
 *  - live, moving shots; graphic frames are punctuation
 *  - bursts of micro-cuts (0.1 to 0.2 s) against held shots (0.8 to 2.4 s)
 *  - jump-cut punch-ins on the same shot, speed-ups inside bursts
 *  - scale always changing: wide, figure, detail, macro
 *  - one light flash, whip moves between blocks, slow opening, simple ending
 * Brand rule (02/12): every transformation reads as weaving. No liquid, no chrome.
 *
 * dur is in frames at 30 fps. start is seconds into the source clip.
 * zoom is [from, to] scale; focus is the point (in %) that stays put.
 */
export const FPS = 30;

export type Hud = { label: string; sub?: string; box: [number, number, number, number] };
export type Shot = {
  src: string;
  dur: number;
  start?: number;
  rate?: number;
  zoom?: [number, number];
  focus?: [number, number];
  hud?: Hud;
  /** exposure kick on the first frames: marks the start of a burst */
  kick?: boolean;
  /** the zoom snaps in and settles instead of moving at constant speed */
  snap?: boolean;
  /** whip: the shot leaves (out) or arrives (in) sideways with motion blur */
  whipOut?: boolean;
  whipIn?: boolean;
  dim?: number;
  /** mirror horizontally (only for shots with no text or logos in frame) */
  flip?: boolean;
  /** vertical render only: horizontal centre of the crop, in % of the visible (already mirrored) frame */
  vx?: number;
  /** portrait still: shown whole at full height over a blurred, darkened copy of itself */
  framed?: boolean;
  /** editorial split: several stills side by side, revealed one after another */
  panels?: string[];
  /** per panel: where each strip looks, CSS object-position */
  panelFocus?: string[];
  /** the frame travels from this offset (in % of the frame) to rest, with the same snap as the zoom */
  pan?: [number, number];
};

/** Jump cut: the same moment shown in steps, each one closer. Reads as energy, not as new shots. */
const punch = (src: string, start: number, focus: [number, number], zooms: number[], each: number, rate = 1): Shot[] =>
  zooms.map((z, i) => ({ src, start: start + (i * each * rate) / FPS, rate, dur: each, zoom: [z, z * 1.04], focus, snap: true }));

export const SHOTS: Shot[] = [
  // 1. the whole weaving take, start to finish, at 5x: loose yarns to closed cloth in under a second
  { src: "c_yarn_weave.mp4", dur: 25, start: 0.0, rate: 5, zoom: [1.2, 1.0], focus: [50, 50], snap: true },

  // 2. burst: place and body
  { ...punch("c_offshore.mp4", 1.0, [28, 42], [1.0], 6)[0], kick: true },
  ...punch("c_offshore.mp4", 1.3, [28, 36], [1.7, 2.6], 4),
  ...punch("c_boots.mp4", 0.3, [50, 62], [1.0, 1.5], 4, 1.6),
  { src: "c_zip.mp4", dur: 5, start: 0.5, rate: 2.2, zoom: [1.1, 1.3], focus: [50, 45], snap: true },
  ...punch("c_stitch.mp4", 0.4, [43, 45], [1.0, 1.7], 4, 1.8),

  // 3. hold: a person walking, then whip away
  { src: "c_plant.mp4", dur: 30, start: 0.5, rate: 1.4, zoom: [1.0, 1.1], focus: [28, 50], whipOut: true },

  // 4. burst: how it is made
  { src: "c_stair.mp4", dur: 5, start: 0.6, rate: 1.8, zoom: [1.05, 1.2], focus: [50, 40], whipIn: true },
  { src: "c_stair.mp4", dur: 4, start: 1.6, rate: 1.8, zoom: [1.8, 1.9], focus: [50, 62] },
  { src: "c_fabric.mp4", dur: 5, start: 0.8, rate: 2.4, zoom: [1.1, 1.3], focus: [50, 55], snap: true },
  { src: "c_yarn_weave.mp4", dur: 6, start: 1.9, rate: 2.0, zoom: [1.3, 1.1], focus: [50, 55], snap: true },
  { src: "F_WIRE.png", dur: 5, zoom: [1.15, 1.0], focus: [69, 50], snap: true, hud: { label: "object (01)", sub: "evk_01 · mesh", box: [58, 1, 22, 97] } },
  { src: "c_wire_chrome.mp4", dur: 12, start: 0.0, rate: 2.4, zoom: [1.0, 1.05], focus: [80, 50] },

  // 5. the centre: the mesh is woven into the garment. Wide, cut in tight on the threads, back out.
  { src: "c_wire_weave.mp4", dur: 30, start: 0.0, rate: 1.7, zoom: [1.0, 1.06], focus: [69, 48], kick: true },
  { src: "c_wire_weave.mp4", dur: 12, start: 1.7, rate: 1.7, zoom: [2.3, 2.5], focus: [69, 44] },
  { src: "c_wire_weave.mp4", dur: 9, start: 2.38, rate: 1.7, zoom: [2.3, 2.5], focus: [69, 70] },
  { src: "c_wire_weave.mp4", dur: 22, start: 2.89, rate: 1.05, zoom: [1.1, 1.0], focus: [69, 50], snap: true, whipOut: true },

  // 6. burst: bodies in weather
  { src: "c_extreme.mp4", dur: 5, start: 2.0, zoom: [2.4, 2.5], focus: [22, 26], whipIn: true },
  { src: "c_extreme.mp4", dur: 5, start: 2.3, zoom: [1.0, 1.05], focus: [25, 50] },
  { src: "F_HALFTONE.png", dur: 4, zoom: [1.5, 1.3], focus: [73, 35], snap: true },
  ...punch("c_boots.mp4", 2.0, [55, 70], [1.4, 2.0], 4, 1.6),
  { src: "c_offshore.mp4", dur: 4, start: 3.5, zoom: [2.2, 2.3], focus: [27, 30] },
  { src: "c_stair.mp4", dur: 5, start: 2.6, rate: 1.8, zoom: [1.1, 1.25], focus: [50, 45], snap: true },

  // 7. hold: rain
  { src: "c_extreme.mp4", dur: 26, start: 3.0, rate: 1.2, zoom: [1.0, 1.08], focus: [25, 50] },

  // 8. burst: cloth, close and closer
  { src: "c_fabric.mp4", dur: 5, start: 0.2, rate: 2.2, zoom: [1.0, 1.2], focus: [50, 55], kick: true, snap: true },
  { src: "c_stitch.mp4", dur: 4, start: 2.2, rate: 1.8, zoom: [1.6, 1.7], focus: [45, 50] },
  { src: "c_fiber.mp4", dur: 4, start: 3.0, rate: 2.0, zoom: [1.8, 1.6], focus: [40, 50], dim: 0.85 },
  { src: "c_yarn_weave.mp4", dur: 5, start: 2.6, rate: 2.0, zoom: [1.0, 1.2], focus: [50, 55], snap: true },
  { src: "c_zip.mp4", dur: 4, start: 1.6, rate: 2.2, zoom: [1.3, 1.4], focus: [50, 45] },

  // 9. payoff: the worker walks into the light. Punch in on the hands, then hold.
  { src: "c_xray_figure.mp4", dur: 22, start: 2.1, rate: 1.0, zoom: [1.0, 1.04], focus: [73, 45], kick: true },
  { src: "c_xray_figure.mp4", dur: 8, start: 2.83, rate: 1.0, zoom: [2.6, 2.7], focus: [74, 42] },
  { src: "c_xray_figure.mp4", dur: 34, start: 3.1, rate: 1.0, zoom: [1.12, 1.0], focus: [73, 45], snap: true },
];

export const TOTAL = SHOTS.reduce((n, s) => n + s.dur, 0);
