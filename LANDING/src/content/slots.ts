/**
 * V02 media slots. The landing is built around media that does not exist yet
 * (brand film, environments, clips, product turn). Each slot names what is
 * missing and its spec; when `src` is filled the component swaps the
 * provisional composition for the real media. Nothing else changes.
 * Full list and briefing: docs/V02_STRUCTURE.md.
 */
export type SlotKind = "video" | "image" | "sequence";
export type Slot = {
  id: string;
  kind: SlotKind;
  spec: string;
  /** main media: video file for video slots, still for image slots */
  src?: string;
  /** narrow screens: a lighter or differently framed file and poster */
  srcMobile?: string;
  posterMobile?: string;
  poster?: string;
  /** video slots: true when the file carries a soundtrack (shows the sound toggle) */
  audio?: boolean;
  /** image slots only: optional looping clip played over the still */
  video?: string;
  videoMobile?: string;
  /** manifesto only: the clips cycled in the centre tile */
  clips?: string[];
};

type SlotName = "heroFilm" | "manifestoClip" | "worldOffshore" | "worldPlant" | "worldExtreme" | "productTurn" | "finaleLoop";

/** Media files live in public/media/v2/. Example: heroFilm.src = "/media/v2/hero.mp4". */
export const slots = {
  heroFilm: { src: "/media/v2/hero.mp4", srcMobile: "/media/v2/hero-mobile.mp4", poster: "/media/v2/hero-poster.webp", posterMobile: "/media/v2/hero-poster-mobile.webp", id: "V2_HERO_FILM", kind: "video", spec: "16:9 · 1920×1080 · 10 a 15 s loop · mp4 + webm" },
  manifestoClip: { clips: ["/media/v2/manifesto-stair.mp4", "/media/v2/manifesto-zip.mp4", "/media/v2/manifesto-fabric.mp4"], id: "V2_MANIFESTO_CLIP", kind: "video", spec: "4:5 · 1080×1350 · 3 clipes de 3 s" },
  worldOffshore: { src: "/media/v2/world-offshore.webp", video: "/media/v2/world-offshore.mp4", videoMobile: "/media/v2/world-offshore-m.mp4", id: "V2_WORLD_OFFSHORE", kind: "image", spec: "16:9 · 2880×1620 + clipe 6 s" },
  worldPlant: { src: "/media/v2/world-plant.webp", video: "/media/v2/world-plant.mp4", videoMobile: "/media/v2/world-plant-m.mp4", id: "V2_WORLD_PLANT", kind: "image", spec: "16:9 · 2880×1620 + clipe 6 s" },
  worldExtreme: { src: "/media/v2/world-extreme.webp", video: "/media/v2/world-extreme.mp4", videoMobile: "/media/v2/world-extreme-m.mp4", id: "V2_WORLD_EXTREME", kind: "image", spec: "16:9 · 2880×1620 + clipe 6 s" },
  productTurn: { id: "V2_PRODUCT_TURN", kind: "sequence", spec: "giro 360° · 72 quadros com alpha, ou GLB" },
  finaleLoop: { src: "/media/v2/finale.mp4", srcMobile: "/media/v2/finale-m.mp4", poster: "/media/evk/EVK_06_FIBER_STRUCTURE.webp", id: "V2_FINALE_LOOP", kind: "video", spec: "16:9 · 1920×1080 · macro de fibra · 8 s loop" },
} as Record<SlotName, Slot>;

export type SlotKey = SlotName;

/** Slot labels are on by default (structure review). NEXT_PUBLIC_SHOW_SLOTS=0 hides them for a presentation. */
export const showSlots = process.env.NEXT_PUBLIC_SHOW_SLOTS !== "0";
