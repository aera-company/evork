import { loadFont } from "@remotion/google-fonts/IBMPlexMono";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { DISPLAY } from "./fonts";
import { Finish, ShotView } from "./HeroFilm";
import { AUDIO_START, SUPERS, TEASER_SHOTS, TEASER_TOTAL, type Super } from "./teaserCut";
import { FPS } from "./timeline";

const { fontFamily: MONO } = loadFont("normal", { weights: ["400", "500"], subsets: ["latin"] });
const BONE = "#f8f6f1";
const ORANGE = "#ff6b18";

/** One word per hit: it rises out of a mask in four frames and leaves on the cut. */
const SuperView = ({ sup, vertical }: { sup: Super; vertical?: boolean }) => {
  const f = useCurrentFrame();
  // in from below, out through the top: the word passes through the line
  const rise =
    interpolate(f, [0, 5], [105, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.poly(4)) }) +
    interpolate(f, [sup.dur - 4, sup.dur], [0, -105], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.poly(3)) });
  const size = vertical ? (sup.size ? 58 : 176) : sup.size ?? 260;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", padding: vertical ? "0 56px 260px 56px" : "0 0 92px 96px" }}>
      {sup.index && (
        <div style={{ fontFamily: MONO, fontSize: 20, letterSpacing: "0.08em", color: BONE, opacity: interpolate(f, [2, 8], [0, 0.85], { extrapolateRight: "clamp" }), marginBottom: 6 }}>
          <span style={{ color: ORANGE }}>{sup.index}</span> / 04
        </div>
      )}
      <div style={{ overflow: "hidden", lineHeight: 1.04, paddingBottom: 8 }}>
        <div
          style={{
            transform: `translateY(${rise}%)`,
            fontFamily: DISPLAY,
            fontWeight: sup.size ? 600 : 800,
            fontStretch: "125%",
            fontSize: size,
            letterSpacing: "-0.03em",
            color: BONE,
            textShadow: "0 4px 60px rgba(5,6,7,0.55)",
          }}
        >
          {sup.text}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * End card on the final hit. The lockup of the site, at 60% of its first size
 * (02/12), and it assembles: the three bands of the E arrive one by one, the
 * rest of the name wipes in, the slash draws, the line follows.
 */
const EndCard = ({ dur, vertical }: { dur: number; vertical?: boolean }) => {
  const f = useCurrentFrame();
  const o = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
  const snap = { ...o, easing: Easing.out(Easing.poly(4)) };
  const flash = interpolate(f, [0, 7], [1, 0], o);
  const drift = interpolate(f, [0, dur], [1, 1.04]);
  const band = (i: number) => ({
    transform: `translateX(${interpolate(f, [i * 3, i * 3 + 9], [-70, 0], snap)}px)`,
    opacity: interpolate(f, [i * 3, i * 3 + 4], [0, 1], o),
  });
  const wipe = interpolate(f, [7, 20], [100, 0], snap);
  const slash = interpolate(f, [14, 22], [0, 1], snap);
  const line = interpolate(f, [18, 28], [0, 1], o);
  const lineX = interpolate(f, [18, 30], [-26, 0], snap);
  const out = interpolate(f, [dur - 16, dur - 2], [1, 0], o);
  return (
    <AbsoluteFill style={{ backgroundColor: "#050607", alignItems: "center", justifyContent: "center" }}>
      <AbsoluteFill style={{ background: `radial-gradient(34% 30% at 50% 50%, ${ORANGE}, transparent 70%)`, opacity: flash * 0.75 }} />
      <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: "center", gap: vertical ? 34 : 46, transform: `scale(${(vertical ? 0.78 : 0.6) * drift})`, opacity: out, color: BONE }}>
        <svg viewBox="0 0 520 100" height={132} fill="currentColor" style={{ overflow: "visible" }}>
          <path d="M0 0h78l-7.4 24H0z" style={band(0)} />
          <path d="M0 38h64l-7.4 24H0z" style={band(1)} />
          <path d="M0 76h78l-7.4 24H0z" style={band(2)} />
          <g style={{ clipPath: `inset(0 ${wipe}% 0 0)` }}>
            <path d="M84 0h28l22 64 22-64h28l-36 100h-28z" />
            <path fillRule="evenodd" d="M232 0h36a40 40 0 0 1 40 40v20a40 40 0 0 1-40 40h-36a40 40 0 0 1-40-40V40a40 40 0 0 1 40-40zm2 24a18 18 0 0 0-18 18v16a18 18 0 0 0 18 18h32a18 18 0 0 0 18-18V42a18 18 0 0 0-18-18z" />
            <path fillRule="evenodd" d="M324 0h58a33 33 0 0 1 12.6 63.5L416 100h-28.5l-18-34H348v34h-24zm24 24v19h32a9.5 9.5 0 0 0 0-19z" />
            <path d="M428 0h24v100h-24zM486 0h31l-41 47 44 53h-31l-37-45v-16z" />
          </g>
        </svg>
        {!vertical && <div style={{ width: 3, height: 190, background: BONE, transform: `rotate(24deg) scaleY(${slash})`, opacity: 0.85 }} />}
        <div style={{ fontFamily: DISPLAY, fontWeight: 600, fontStretch: "125%", fontSize: 104, letterSpacing: "-0.02em", opacity: line, transform: `translateX(${lineX}px)`, whiteSpace: "nowrap" }}>Work evolved.</div>
      </div>
      <div style={{ position: "absolute", bottom: vertical ? 230 : 64, fontFamily: MONO, fontSize: 16, letterSpacing: "0.12em", color: BONE, opacity: line * out * 0.55, textTransform: "uppercase" }}>
        Advanced workwear systems · In development
      </div>
    </AbsoluteFill>
  );
};

/** Corner credits, the way fashion films sign the frame: tiny, steady, out of the way. */
const Credits = ({ vertical }: { vertical?: boolean }) => {
  const f = useCurrentFrame();
  const tc = `${String(Math.floor(f / FPS)).padStart(2, "0")}:${String(f % FPS).padStart(2, "0")}`;
  const on = interpolate(f, [4, 14], [0, 0.72], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const base: React.CSSProperties = { position: "absolute", fontFamily: MONO, fontSize: 17, letterSpacing: "0.1em", color: BONE, textTransform: "uppercase", opacity: on };
  return (
    <>
      {/* vertical: inside the safe area that phone interfaces leave free */}
      <div style={{ ...base, left: vertical ? 56 : 96, top: vertical ? 210 : 60 }}>EVORK · Work evolved</div>
      <div style={{ ...base, right: vertical ? 56 : 96, top: vertical ? 210 : 60 }}>{vertical ? "Concept film" : "Concept film · 2026"}</div>
      {!vertical && <div style={{ ...base, right: 96, bottom: 60 }}>{tc}</div>}
    </>
  );
};

export const Teaser = ({ vertical = false }: { vertical?: boolean }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: "#050607" }}>
      <Audio
        src={staticFile("track.mp3")}
        startFrom={Math.round(AUDIO_START * FPS)}
        volume={(a) => interpolate(a, [0, 2, TEASER_TOTAL - 24, TEASER_TOTAL - 1], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {TEASER_SHOTS.map((shot, i) => (
        <Sequence key={i} from={shot.at} durationInFrames={shot.dur}>
          {shot.src === "BLACK" ? <AbsoluteFill style={{ backgroundColor: "#050607" }} /> : shot.src === "END" ? <EndCard dur={shot.dur} vertical={vertical} /> : <ShotView shot={shot} vertical={vertical} />}
        </Sequence>
      ))}
      {f < TEASER_SHOTS[TEASER_SHOTS.length - 1].at && <Finish />}
      {f < TEASER_SHOTS[TEASER_SHOTS.length - 1].at && <Credits vertical={vertical} />}
      {SUPERS.map((sup, i) => (
        <Sequence key={i} from={sup.at} durationInFrames={sup.dur}>
          <SuperView sup={sup} vertical={vertical} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
