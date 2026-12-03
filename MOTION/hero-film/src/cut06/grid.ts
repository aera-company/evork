/**
 * EVORK teaser, CUT 06, director's cut. Independent from cut 04 (src/teaserCut.ts).
 *
 * MUSIC. Same track, entering 6.4 s earlier than cut 04 (3:13.4): there the score
 * hits once per bar, so the opening gets its own pulse before the big hit.
 *   bar accents k -23 -19 -15 -11 | BIG HIT k -9 | quiet k -3..7 | hit k 7
 *   hit k 19 | groove k 23 | peak k 44 | FINAL HIT k 55 | tail to silence
 * Beat k is at 204.06 + 0.453 k seconds of the track. B(k) is its film frame.
 */
export const FPS = 30;
export const AUDIO_START = 193.4;
export const TOTAL = 1218; // 40.6 s
export const B = (k: number) => Math.round(319.8 + 13.59 * k);

/** Sentence case is the house style. Flip to set every headline in capitals. */
export const CAPS = false;
export const T = (s: string) => (CAPS ? s.toUpperCase() : s);

export const ORANGE = "#ff6b18";
export const BONE = "#f8f6f1";
export const CARBON = "#08090b";

/** Measured on the waveform: the final hit (35.77 s) and the second chord after it (36.57 s). */
export const HIT = 1073;
export const CHORD2 = 1097;
