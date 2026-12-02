/**
 * EVORK motion system V01. One language for the landing and the brand film.
 * CSS mirrors live in globals.css (:root). See MOTION/BRAND_FILM_HANDOFF.md.
 */
export const ease = {
  /** arrivals, reveals, type rising out of a mask */
  evolve: [0.16, 1, 0.3, 1],
  /** cross moves, wipes, view changes: symmetrical like a shuttle */
  weave: [0.65, 0, 0.35, 1],
  /** interface feedback */
  seam: [0.3, 0, 0, 1],
} as const;

export const duration = { fast: 0.18, base: 0.48, slow: 0.9, cine: 1.4 } as const;

/**
 * Hero choreography, as fractions of the pinned scroll distance.
 * The change of scale is the signature: garment, weave, fiber.
 */
export const HERO = {
  uiOut: [0.02, 0.1],
  typeOut: [0.02, 0.2],
  turn: 0.1, // front becomes perspective
  pushIn: [0.16, 0.5],
  maxScale: 14,
  focal: { x: 50, y: 42 }, // % of the render: plain cloth below the waist
  matchCut: [0.38, 0.5], // macro weave dissolves in while the cloth fills the frame
  settle: [0.38, 0.58],
  contract: [0.54, 0.74], // full bleed becomes a plate at native resolution
  copyIn: 0.62,
  toFiber: [0.78, 0.9],
  stage: { weave: 0.44, fiber: 0.84 },
} as const;
