import { AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame } from "remotion";
import type { CSSProperties } from "react";
import { B, BONE, CARBON, ORANGE, T } from "./grid";
import { MONO, Pillar, Line, cl, face, in3, io, out4 } from "./Type";

const fill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };
const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

/* ---------- 1. LIGHTWEIGHT & COMFORT: the words ride the cloth, then the body carries them away ---------- */
export const Lightweight = ({ dur, split }: { dur: number; split: number }) => {
  const f = useCurrentFrame();
  const second = f >= split;
  const words = ["Less", "weight."];
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      {!second ? (
        <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, split], [1.22, 1.04])}) rotate(${interpolate(f, [0, split], [-1.5, 0])}deg)` }}>
          <OffthreadVideo src={staticFile("c_fabric.mp4")} startFrom={6} playbackRate={0.85} muted style={fill} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ transform: `translateX(${interpolate(f, [split, dur], [-5, 1.5], out4)}%) scale(${interpolate(f, [split, dur], [1.3, 1.1], out4)})`, transformOrigin: "82% 50%" }}>
          <Img src={staticFile("E07_MOTION.jpg")} style={fill} />
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "linear-gradient(0deg,rgba(5,6,7,.72) 0,rgba(5,6,7,0) 52%),linear-gradient(180deg,rgba(5,6,7,.6) 0,transparent 28%)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 0 84px 92px" }}>
        {!second ? (
          <div style={{ display: "flex", gap: 46 }}>
            {words.map((w, wi) => (
              <div key={w} style={{ display: "flex" }}>
                {w.split("").map((c, i) => {
                  const k = wi * 5 + i;
                  // each letter floats up and hangs with the slow wave of the cloth
                  const y = interpolate(f, [k * 1.2, k * 1.2 + 14], [130, 0], out4) + Math.sin((f - k * 3.2) / 9) * 11;
                  return <span key={i} style={{ ...face(205), color: BONE, transform: `translateY(${y}px)`, opacity: interpolate(f, [k * 1.2, k * 1.2 + 8], [0, 1], cl), textShadow: "0 8px 50px rgba(0,0,0,.5)" }}>{c}</span>;
                })}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ ...face(205), color: BONE, letterSpacing: `${interpolate(f, [split, dur], [-0.09, -0.02], out4)}em`, transform: `translateX(${interpolate(f, [split, split + 14], [-260, 0], out4)}px)`, opacity: interpolate(f, [split, split + 5], [0, 1], cl), textShadow: "0 8px 50px rgba(0,0,0,.6)" }}>{T("More freedom.")}</div>
        )}
      </AbsoluteFill>
      <Pillar n={0} name="Lightweight & comfort" dur={dur} />
    </AbsoluteFill>
  );
};

/* ---------- 2. ODOR CONTROL: from the open weave to the open collar ---------- */
export const Odor = ({ dur, split }: { dur: number; split: number }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, split], [2.3, 1.25], out4);
  const strips = 14;
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${z})`, transformOrigin: "24% 45%" }}>
        <Img src={staticFile("E04_SLEEVE.jpg")} style={fill} />
      </AbsoluteFill>
      {/* the next picture arrives as weft: strips from alternate sides */}
      {f >= split - 8 && Array.from({ length: strips }).map((_, i) => {
        const x = interpolate(f, [split - 8 + (i % 4), split + 5 + (i % 4)], [i % 2 ? 101 : -101, 0], out4);
        return (
          <div key={i} style={{ position: "absolute", left: 0, right: 0, top: `${(i * 100) / strips}%`, height: `${100 / strips + 0.15}%`, overflow: "hidden", transform: `translateX(${x}%)` }}>
            <div style={{ position: "absolute", left: 0, top: `${-i * 100}%`, width: "100%", height: `${strips * 100}%`, transform: `scale(${interpolate(f, [split, dur], [1.14, 1.04])})`, transformOrigin: "50% 60%" }}>
              <Img src={staticFile("E03_ZIP_HANDS.jpg")} style={fill} />
            </div>
          </div>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(0deg,rgba(5,6,7,.86) 0,rgba(5,6,7,0) 56%),linear-gradient(180deg,rgba(5,6,7,.6) 0,transparent 28%)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 0 72px 92px" }}>
        <Line size={168} at={5} dur={dur - 5}>{T("Comfort")}</Line>
        <Line size={168} at={B(8.5) - B(7) + 4} dur={dur - (B(8.5) - B(7) + 4)} style={{ marginTop: -26 }}>{T("beyond the shift.")}</Line>
      </AbsoluteFill>
      <Pillar n={1} name="Odor control" dur={dur} />
    </AbsoluteFill>
  );
};

/* ---------- 3. FLAME RESISTANCE: heat as light on steel and cloth. No fire, no test ---------- */
export const Flame = ({ dur, split, heat }: { dur: number; split: number; heat: string }) => {
  const f = useCurrentFrame();
  const second = f >= split;
  const beam = interpolate(f, [0, dur], [-35, 125]);
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: second ? `scale(${interpolate(f, [split, dur], [1.3, 1.06], out4)})` : `scale(${interpolate(f, [0, split], [1.3, 1.1], out4)}) translateX(${interpolate(f, [0, split], [-4, 1])}%)` }}>
        <Img src={staticFile(second ? "E10_RAIL.jpg" : heat)} style={{ ...fill, filter: `contrast(1.08) brightness(${interpolate(f, [0, 5], [1.8, 1], cl)})` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `radial-gradient(30% 90% at ${beam}% 50%,rgba(255,120,30,.5),transparent 70%)`, mixBlendMode: "screen" }} />
      <AbsoluteFill style={{ background: "linear-gradient(0deg,rgba(5,6,7,.86) 0,rgba(5,6,7,0) 58%),linear-gradient(180deg,rgba(5,6,7,.65) 0,transparent 30%)" }} />
      <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 0 72px 92px" }}>
        {/* the words heat up as the light crosses them, then cool to white */}
        {["Engineered", "for protection."].map((w, i) => (
          <Line key={w} size={176} at={4 + i * (B(14.5) - B(13))} dur={dur - 4 - i * (B(14.5) - B(13))} style={{ marginTop: i ? -26 : 0 }}>
            <span style={{ backgroundImage: `linear-gradient(90deg,${BONE} 0,${BONE} ${beam - 26}%,#ffb066 ${beam - 9}%,${ORANGE} ${beam}%,#ffb066 ${beam + 9}%,${BONE} ${beam + 26}%)`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{T(w)}</span>
          </Line>
        ))}
      </AbsoluteFill>
      <Pillar n={2} name="Flame resistance" dur={dur} />
    </AbsoluteFill>
  );
};

/* ---------- 4. EXTENDED DURABILITY: out of the cloth into the number (internal) or the word (public) ---------- */
export const Durability = ({ dur, pub }: { dur: number; pub: boolean }) => {
  const f = useCurrentFrame();
  const b = (k: number) => B(k) - B(19);
  // starts with the weave filling the frame, pulls back through it
  const z = interpolate(f, [0, 22], [15, 1], { ...cl, easing: (t) => 1 - Math.pow(1 - t, 3) }) * interpolate(f, [22, b(23)], [1, 1.05], cl);
  const turn = interpolate(f, [0, b(23)], [-17, 7], io);
  const leave = interpolate(f, [b(23), b(24)], [0, 1], out4);
  const text = pub ? "Extended" : "3×";
  const size = pub ? 272 : 830;
  const tex = (dx: number): CSSProperties => ({
    ...face(size, 900), letterSpacing: "-0.05em", lineHeight: 0.86, backgroundImage: `url(${staticFile("T_WEAVE.jpg")})`, backgroundSize: "1500px", backgroundPosition: `${f * 1.2 + dx}px ${-f * 0.8}px`,
    WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", padding: pub ? "0 0.16em 0.08em" : "0 0.06em 0.08em",
  });
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden", perspective: 1500 }}>
      <AbsoluteFill style={{ background: "radial-gradient(60% 60% at 50% 55%,rgba(255,107,24,.16),transparent 75%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", transformStyle: "preserve-3d", transform: `translate3d(${leave * 20}%,${leave * -9}%,0) scale(${z * (1 - leave * 0.4)}) rotateY(${turn * (1 - leave)}deg)`, transformOrigin: pub ? "50% 50%" : "47% 63%", opacity: pub ? 1 - leave : 1 }}>
        {/* three layers: each beat lays one more behind the number */}
        {[3, 2, 1].map((i) => {
          const on = interpolate(f, [b(19 + i), b(19 + i) + 7], [0, 1], out4);
          return <div key={i} style={{ position: "absolute", ...face(size, 900), letterSpacing: "-0.05em", lineHeight: 0.86, padding: pub ? "0 0.16em 0.08em" : "0 0.06em 0.08em", color: "transparent", WebkitTextStroke: `4px rgba(255,107,24,${0.95 - i * 0.2})`, transform: `translate3d(${i * (pub ? 26 : 62) * on}px,${-i * 34 * on}px,${-i * 120}px)`, opacity: on }}>{text}</div>;
        })}
        {/* thickness */}
        {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ position: "absolute", ...face(size, 900), letterSpacing: "-0.05em", lineHeight: 0.86, padding: pub ? "0 0.16em 0.08em" : "0 0.06em 0.08em", color: `rgb(${90 - i * 5},${30 - i * 2},8)`, transform: `translateZ(${-4 - i * 5}px)` }}>{text}</div>)}
        <div style={{ position: "absolute", ...tex(0), filter: `brightness(${interpolate(f, [0, 8], [1.7, 1.12], cl)})` }}>{text}</div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(0deg,rgba(5,6,7,.85) 0,transparent 32%),linear-gradient(180deg,rgba(5,6,7,.8) 0,transparent 26%)" }} />
      {f >= 16 && f < b(23) && (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: pub ? 200 : 66 }}>
          <Line size={104} weight={700} at={18} dur={b(23) - 18} style={{ textAlign: "center" }}>{T(pub ? "Durability." : "More wash cycles.")}</Line>
        </AbsoluteFill>
      )}
      {f >= b(23) && (
        <AbsoluteFill style={{ justifyContent: "flex-end", padding: "0 0 72px 92px" }}>
          <Line size={215} at={b(23)} dur={dur - b(23)}>{T("Built")}</Line>
          <Line size={215} at={b(24)} dur={dur - b(24)} style={{ marginTop: -36 }}>{pub ? <span style={{ ...tex(0), ...face(215, 900), padding: 0, WebkitBackgroundClip: "text", color: "transparent", filter: "brightness(1.35)" }}>{T("for more.")}</span> : T("for more.")}</Line>
        </AbsoluteFill>
      )}
      <Pillar n={3} name="Extended durability" dur={dur} note={pub ? "Development objective" : "Internal presentation · Documentation pending"} />
    </AbsoluteFill>
  );
};

/* ---------- HUMAN: aerial, only if a real plate exists ---------- */
export const Aerial = ({ dur, src }: { dur: number; src: string }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${interpolate(f, [0, dur], [1.05, 1.34])}) rotate(${interpolate(f, [0, dur], [-1, 0.6])}deg)`, transformOrigin: "68% 50%", filter: `brightness(${interpolate(f, [0, 5], [1.7, 1], cl)})` }}>
        <Img src={staticFile(src)} style={fill} />
      </AbsoluteFill>
      {/* mist passing closer to the camera than the platform: parallax */}
      <AbsoluteFill style={{ background: "radial-gradient(40% 24% at 30% 78%,rgba(190,205,215,.22),transparent 100%),radial-gradient(46% 20% at 80% 30%,rgba(190,205,215,.16),transparent 100%)", transform: `translateX(${interpolate(f, [0, dur], [9, -12])}%) scale(1.5)` }} />
    </AbsoluteFill>
  );
};

/* ---------- KEY VISUAL: the headline stands between the sun and the person ---------- */
export const Monument = ({ dur }: { dur: number }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 10], [1.5, 1.0], out4) * interpolate(f, [10, dur], [1, 1.05], cl);
  const pulse = 1 + 0.22 * Math.max(0, 1 - ((f % 13.59) / 8));
  const half = (t: string, at: number, left: boolean) => (
    <div style={{ width: "50%", boxSizing: "border-box", display: "flex", justifyContent: left ? "flex-end" : "flex-start", paddingRight: left ? 150 : 0, paddingLeft: left ? 0 : 132 }}>
      <div style={{ ...face(112), color: BONE, transform: `translateX(${interpolate(f, [at, at + 16], [left ? 420 : -420, 0], out4) + (left ? -1 : 1) * f * 0.35}px)`, opacity: interpolate(f, [at, at + 5], [0, 1], cl) }}>{T(t)}</div>
    </div>
  );
  const at2 = B(37) - B(35.5);
  const pose: CSSProperties = { transform: `scale(${z})`, transformOrigin: "49.5% 5%" };
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <AbsoluteFill style={pose}><Img src={staticFile("E06_SILHOUETTE.jpg")} style={{ ...fill, filter: `brightness(${pulse})` }} /></AbsoluteFill>
      {/* the words come out from behind the person, to both sides */}
      <AbsoluteFill style={{ justifyContent: "center", paddingBottom: 120, gap: 8 }}>
        <div style={{ display: "flex" }}>{half("Engineered", 4, true)}{half("around", 4, false)}</div>
        <div style={{ display: "flex" }}>{half("the", at2, true)}{half("human.", at2, false)}</div>
      </AbsoluteFill>
      <AbsoluteFill style={pose}><Img src={staticFile("E06_FIGURE.png")} style={fill} /></AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- PRODUCT: one space, one camera move through the colour system ---------- */
const SUITS = [
  { src: "EVK_02_PRODUCT_PERSPECTIVE_cutout_graphite.webp", x: -1120, z: -420, max: 0.72 },
  { src: "EVK_03_PRODUCT_REAR_cutout.webp", x: 1120, z: -420, max: 0.8 },
  { src: "EVK_01_HERO_PRODUCT_cutout_carbon.webp", x: -560, z: -90, max: 0.74 },
  { src: "EVK_01_HERO_PRODUCT_cutout_navy.webp", x: 560, z: -90, max: 0.72 },
  { src: "EVK_01_HERO_PRODUCT_cutout.webp", x: 0, z: 190, max: 1.12 },
];
export const ProductSpace = ({ dur, lit }: { dur: number; lit: number }) => {
  const f = useCurrentFrame();
  // one move: close on carbon black, past the row, and out until the system stands together
  const t = interpolate(f, [0, lit + 6], [0, 1], io);
  const camX = interpolate(t, [0, 0.5, 1], [640, -380, 0]);
  const camZ = interpolate(t, [0, 0.5, 1], [760, 560, 0]) + interpolate(f, [lit, dur], [0, 60], cl);
  const camY = interpolate(t, [0, 1], [190, 4]);
  const orbit = interpolate(t, [0, 0.5, 1], [22, -14, 0]);
  const on = interpolate(f, [lit, lit + 8], [0, 1], out4);
  const focusX = interpolate(t, [0, 1], [-560, 480]);
  return (
    <AbsoluteFill style={{ backgroundColor: CARBON, overflow: "hidden" }}>
      <AbsoluteFill style={{ background: `radial-gradient(52% 70% at 50% 62%,rgba(255,107,24,${0.1 + on * 0.55}),transparent 72%)` }} />
      <AbsoluteFill style={{ background: `linear-gradient(0deg,rgba(255,107,24,${on * 0.22}) 0,transparent 22%)` }} />
      <AbsoluteFill style={{ perspective: 1500, perspectiveOrigin: "50% 46%" }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", transformStyle: "preserve-3d", transform: `translate3d(${camX}px,${camY}px,${camZ}px) rotateY(${orbit}deg)` }}>
          {SUITS.map((s) => {
            const pass = Math.max(0, 1 - Math.abs(focusX - s.x) / 620);
            const br = Math.min(s.max, s.max * (0.42 + 0.75 * pass)) * (1 - on) + s.max * on;
            const img: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" };
            return (
              <div key={s.src} style={{ position: "absolute", width: 660, height: 990, left: -330, top: -500, transform: `translate3d(${s.x}px,0,${s.z}px) rotateY(${-orbit}deg)` }}>
                <Img src={staticFile(s.src)} style={{ ...img, transform: "scaleY(-1)", transformOrigin: "50% 91.5%", opacity: 0.2, filter: `brightness(${br}) blur(3px)`, WebkitMaskImage: "linear-gradient(to top,transparent 60%,#000 92%)", maskImage: "linear-gradient(to top,transparent 60%,#000 92%)" }} />
                <Img src={staticFile(s.src)} style={{ ...img, filter: `brightness(${br}) contrast(1.08)` }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Photograph that answers the previous one with continuous physical travel. */
export const Slide = ({ src, dur, from, focus, z0 = 1.3, z1 = 1.06 }: { src: string; dur: number; from: number; focus: string; z0?: number; z1?: number }) => {
  const f = useCurrentFrame();
  const x = interpolate(f, [0, 9], [from, 0], out4);
  return (
    <AbsoluteFill style={{ overflow: "hidden", transform: `translateX(${x}%)` }}>
      <AbsoluteFill style={{ transform: `translateX(${-x * 0.16}%) scale(${interpolate(f, [0, dur], [z0, z1], out4)})`, transformOrigin: focus }}>
        <Img src={staticFile(src)} style={fill} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export { MONO, in3, rnd };
