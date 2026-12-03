import { loadFont } from "@remotion/google-fonts/IBMPlexMono";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { HERO_FADE, HERO_SHOTS } from "./hero";
import { FPS, SHOTS, type Hud, type Shot } from "./timeline";

const { fontFamily } = loadFont("normal", { weights: ["400", "500"], subsets: ["latin"] });
const ORANGE = "#ff6b18";
const BONE = "#f8f6f1";

/** One shot: always moving. A slow push (or pull) around a focus point, plus the clip's own motion. */
export const ShotView = ({ shot, fade = 0, vertical = false }: { shot: Shot; fade?: number; vertical?: boolean }) => {
  const f = useCurrentFrame();
  const [z0, z1] = shot.zoom ?? [1, 1.04];
  const [fx, fy] = shot.focus ?? [50, 50];
  // snap: most of the move happens in the first frames, then it settles
  const scale = interpolate(f, [0, shot.dur], [z0, z1], shot.snap ? { easing: Easing.out(Easing.poly(4)) } : undefined);
  // exposure kick: the first frames of a burst arrive overexposed and settle
  const kick = shot.kick ? interpolate(f, [0, 5], [2.1, 1], { extrapolateRight: "clamp" }) : 1;
  const jolt = shot.kick ? interpolate(f, [0, 6], [1.05, 1], { extrapolateRight: "clamp" }) : 1;
  // whip: four frames of sideways travel with stretch and blur, leaving or arriving
  const W = 4;
  const out = shot.whipOut ? interpolate(f, [shot.dur - W, shot.dur], [0, 1], { extrapolateLeft: "clamp", easing: Easing.in(Easing.cubic) }) : 0;
  const inn = shot.whipIn ? interpolate(f, [0, W], [1, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }) : 0;
  const whip = out - inn; // -1 arriving from the right, +1 leaving to the left
  // pan: photographs travel into place instead of just scaling
  const ease = { extrapolateRight: "clamp" as const, easing: Easing.out(Easing.poly(4)) };
  const px = shot.pan ? interpolate(f, [0, Math.max(8, shot.dur)], [shot.pan[0], 0], ease) : 0;
  const py = shot.pan ? interpolate(f, [0, Math.max(8, shot.dur)], [shot.pan[1], 0], ease) : 0;
  // a kick also shakes the frame for four frames
  const amp = shot.kick ? interpolate(f, [0, 5], [9, 0], { extrapolateRight: "clamp" }) : 0;
  const sx = Math.sin(f * 12.9898) * amp;
  const sy = Math.cos(f * 78.233) * amp * 0.6;
  const whipAmt = Math.abs(whip);
  // dissolve in over the previous shot (calm loop only)
  const opacity = fade ? interpolate(f, [0, fade], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }) : 1;
  const media = { width: "100%", height: "100%", objectFit: "cover" as const, transform: shot.flip ? "scaleX(-1)" : undefined,
    // vertical frame: crop the 16:9 source around the shot's own focus point
    objectPosition: vertical ? `${shot.flip ? 100 - (shot.vx ?? fx) : shot.vx ?? fx}% 50%` : undefined };
  const isVideo = shot.src.endsWith(".mp4");
  return (
    <AbsoluteFill style={{ backgroundColor: fade ? "transparent" : "#050607", overflow: "hidden", opacity }}>
      <AbsoluteFill
        style={{
          transform: `translate(${sx}px, ${sy}px) translateX(${-whip * 46 + px}%) translateY(${py}%) scaleX(${1 + whipAmt * 0.5}) scale(${scale * jolt})`,
          transformOrigin: `${vertical ? 50 : fx}% ${fy}%`,
          filter: `brightness(${kick * (shot.dim ?? 1)}) blur(${whipAmt * 26}px)`,
        }}
      >
        {shot.panels ? (
          // editorial split: equal vertical strips, each one wiping in two frames after the last
          <AbsoluteFill style={{ flexDirection: vertical ? "column" : "row", gap: 6, backgroundColor: "#050607" }}>
            {shot.panels.map((src, i) => {
              const open = interpolate(f, [i * 2, i * 2 + 5], [100, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.poly(4)) });
              // each strip keeps settling after it opens, so the split never sits still
              const inner = interpolate(f, [i * 2, shot.dur], [1.16, 1.0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.poly(3)) });
              return (
                <div key={src} style={{ flex: 1, overflow: "hidden", position: "relative", clipPath: vertical ? `inset(0 ${i % 2 ? open : 0}% 0 ${i % 2 ? 0 : open}%)` : `inset(${i % 2 ? 0 : open}% 0 ${i % 2 ? open : 0}% 0)` }}>
                  <Img src={staticFile(src)} style={{ ...media, objectPosition: shot.panelFocus?.[i] ?? "50% 40%", transform: `scale(${inner})` }} />
                </div>
              );
            })}
          </AbsoluteFill>
        ) : shot.framed ? (
          <>
            <Img src={staticFile(shot.src)} style={{ ...media, filter: "blur(46px) brightness(0.5) saturate(1.1)", transform: "scale(1.25)" }} />
            <Img src={staticFile(shot.src)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" }} />
          </>
        ) : isVideo ? (
          <OffthreadVideo src={staticFile(shot.src)} startFrom={Math.round((shot.start ?? 0) * FPS)} playbackRate={shot.rate ?? 1} muted style={media} />
        ) : (
          <Img src={staticFile(shot.src)} style={media} />
        )}
      </AbsoluteFill>
      {/* the tracking box is laid out for 16:9; the vertical cut goes without it */}
      {shot.hud && !vertical && <HudView hud={shot.hud} dur={shot.dur} />}
    </AbsoluteFill>
  );
};

/** Specimen overlay: a tracking box that snaps on, a label, running coordinates. Punctuation only. */
const HudView = ({ hud, dur }: { hud: Hud; dur: number }) => {
  const f = useCurrentFrame();
  const [x, y, w, h] = hud.box;
  const on = interpolate(f, [0, 4], [0, 1], { extrapolateRight: "clamp" });
  const off = dur > 40 ? interpolate(f, [26, 40], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const grow = interpolate(f, [0, 5], [1.12, 1], { extrapolateRight: "clamp" });
  const c = 22; // corner length
  const corner = (pos: React.CSSProperties, bt: boolean, bl: boolean): React.CSSProperties => ({
    position: "absolute",
    width: c,
    height: c,
    ...pos,
    borderTop: bt ? `2px solid ${BONE}` : undefined,
    borderBottom: !bt ? `2px solid ${BONE}` : undefined,
    borderLeft: bl ? `2px solid ${BONE}` : undefined,
    borderRight: !bl ? `2px solid ${BONE}` : undefined,
  });
  const n = (seed: number) => (((f * 37 + seed * 911) % 9000) / 10 + 100).toFixed(1);
  return (
    <AbsoluteFill style={{ opacity: on * off, fontFamily, color: BONE, fontSize: 17, letterSpacing: "0.06em" }}>
      <div style={{ position: "absolute", left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%`, transform: `scale(${grow})` }}>
        <div style={corner({ left: 0, top: 0 }, true, true)} />
        <div style={corner({ right: 0, top: 0 }, true, false)} />
        <div style={corner({ left: 0, bottom: 0 }, false, true)} />
        <div style={corner({ right: 0, bottom: 0 }, false, false)} />
        <div style={{ position: "absolute", left: "50%", top: "42%", width: 14, height: 14, marginLeft: -7, border: `2px solid ${ORANGE}` }} />
      </div>
      {/* leader line from the box to the label */}
      <div style={{ position: "absolute", left: `${x - 9}%`, top: `${y + 14}%`, width: "9%", height: 1, background: "rgba(248,246,241,0.55)" }} />
      <div style={{ position: "absolute", right: `${100 - x + 9.6}%`, top: `${y + 12.4}%`, textAlign: "right", lineHeight: 1.5 }}>
        <div style={{ fontWeight: 500 }}>{hud.label}</div>
        {hud.sub && <div style={{ opacity: 0.66 }}>{hud.sub}</div>}
        <div style={{ opacity: 0.66, color: ORANGE }}>
          x {n(1)} · y {n(2)}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Film grain and a soft vignette, so stills and clips from different sources sit in one picture. */
export const Finish = () => {
  const f = useCurrentFrame();
  return (
    <>
      <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 55% 45%, transparent 55%, rgba(5,6,7,0.5) 100%)" }} />
      <AbsoluteFill style={{ opacity: 0.11, mixBlendMode: "overlay" }}>
        <svg width="100%" height="100%">
          <filter id="g">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={f % 12} />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#g)" />
        </svg>
      </AbsoluteFill>
    </>
  );
};

export const HeroFilm = () => {
  let at = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#050607" }}>
      {SHOTS.map((shot, i) => {
        const from = at;
        at += shot.dur;
        return (
          <Sequence key={i} from={from} durationInFrames={shot.dur}>
            <ShotView shot={shot} />
          </Sequence>
        );
      })}
      <Finish />
    </AbsoluteFill>
  );
};

/** The landing hero: four long shots with dissolves. See src/hero.ts. */
export const HeroLoop = ({ vertical = false }: { vertical?: boolean }) => {
  // the first shot is shifted back by one fade: its head is used for the closing dissolve
  let at = -HERO_FADE;
  const total = HERO_SHOTS.reduce((n, sh) => n + sh.dur, 0) - HERO_FADE * HERO_SHOTS.length;
  return (
    <AbsoluteFill style={{ backgroundColor: "#050607" }}>
      {HERO_SHOTS.map((shot, i) => {
        const from = at;
        at += shot.dur - HERO_FADE;
        return (
          <Sequence key={i} from={from} durationInFrames={shot.dur}>
            <ShotView shot={shot} fade={i === 0 ? 0 : HERO_FADE} vertical={vertical} />
          </Sequence>
        );
      })}
      {/* the loop closes on the opening of shot one, so the cut back to frame 0 is invisible */}
      <Sequence from={total - HERO_FADE} durationInFrames={HERO_FADE}>
        <ShotView shot={HERO_SHOTS[0]} fade={HERO_FADE} vertical={vertical} />
      </Sequence>
      <Finish />
    </AbsoluteFill>
  );
};
