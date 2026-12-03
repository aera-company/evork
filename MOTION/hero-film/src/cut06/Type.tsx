import { loadFont } from "@remotion/google-fonts/IBMPlexMono";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { CSSProperties, ReactNode } from "react";
import { DISPLAY } from "../fonts";
import { BONE, ORANGE, T } from "./grid";

export const { fontFamily: MONO } = loadFont("normal", { weights: ["400", "500"], subsets: ["latin"] });
export const cl = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
export const out4 = { ...cl, easing: Easing.out(Easing.poly(4)) };
export const in3 = { ...cl, easing: Easing.in(Easing.poly(3)) };
export const io = { ...cl, easing: Easing.inOut(Easing.cubic) };
/** True in the 9:16 cut. Every scene reads this and lays itself out again. */
export const useV = () => { const { width, height } = useVideoConfig(); return height > width; };
export const face = (size: number, weight = 800): CSSProperties => ({
  fontFamily: DISPLAY, fontWeight: weight, fontStretch: "125%", fontSize: size, letterSpacing: "-0.035em", lineHeight: 0.98, whiteSpace: "nowrap",
});

/** A line that passes through its own mask: in from below, out through the top. */
export const Line = ({ children, size, weight, at = 0, dur, style, color = BONE }: { children: ReactNode; size: number; weight?: number; at?: number; dur?: number; style?: CSSProperties; color?: string }) => {
  const f = useCurrentFrame() - at;
  const y = interpolate(f, [0, 8], [150, 0], out4) + (dur ? interpolate(f, [dur - 5, dur], [0, -150], in3) : 0);
  return (
    <div style={{ overflow: "hidden", fontSize: size, padding: "0.04em 0.1em 0.28em 0", marginBottom: "-0.12em", ...style }}>
      <div style={{ ...face(size, weight), color, transform: `translateY(${y}%)` }}>{children}</div>
    </div>
  );
};

/** Chapter word, as in cut 04: bottom left, very large. */
export const Chapter = ({ text, dur, size = 250 }: { text: string; dur: number; size?: number }) => {
  const v = useV();
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", padding: v ? "0 0 260px 56px" : "0 0 70px 92px" }}>
      <Line size={v ? Math.min(226, 950 / (text.length * 0.63)) : size} dur={dur}>{T(text)}</Line>
    </AbsoluteFill>
  );
};

/** Name of a performance pillar: small, orange mark, always the same place. */
export const Pillar = ({ n, name, dur, note = "Development objective" }: { n: number; name: string; dur: number; note?: string }) => {
  const f = useCurrentFrame();
  const v = useV();
  const o = interpolate(f, [2, 9], [0, 1], cl) * interpolate(f, [dur - 5, dur - 1], [1, 0], cl);
  const bars = interpolate(f, [2, 14], [0, 1], out4);
  return (
    <div style={{ position: "absolute", left: v ? 56 : 96, right: v ? 56 : 96, top: v ? 190 : 120, display: "flex", flexDirection: v ? "column" : "row", gap: v ? 14 : undefined, alignItems: "flex-start", justifyContent: "space-between", opacity: o, color: BONE, textShadow: "0 0 24px rgba(0,0,0,.7)" }}>
      <div style={{ display: "flex", flexWrap: v ? "wrap" : undefined, alignItems: "center", gap: 20 }}>
        {/* four marks, the current one lit: progress without numbers */}
        <div style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ width: 26 * bars, height: 9, background: i === n ? ORANGE : "rgba(248,246,241,.32)", clipPath: "polygon(0 0,100% 0,88% 100%,0 100%)" }} />
          ))}
        </div>
        <div style={{ ...face(v ? 38 : 46, 700), letterSpacing: "-0.02em" }}><span style={{ display: v && name ? "none" : undefined, opacity: 0.55, fontWeight: 500 }}>{T("Performance")}&nbsp;&nbsp;</span>{name && T(name)}</div>
      </div>
      <div style={{ fontFamily: MONO, fontSize: v ? 24 : 19, letterSpacing: ".06em", opacity: 0.8, paddingTop: v ? 0 : 12 }}>{note}</div>
    </div>
  );
};
