import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { B, BONE, CARBON, ORANGE, T, TOTAL } from "./grid";
import { E_PATH, VORK } from "./Wordmark";
import { Line, cl, face, in3, io, out4 } from "./Type";

const rnd = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

/**
 * THE EVORK SIGNATURE. Threads cross the frame and weave the statement; the same
 * threads then lose their wave, pull tight and pack into the three bars of the E.
 * On the final hit the E travels to its place in the wordmark and VORK arrives in white.
 * One set of threads from start to end: nothing is swapped, the E is made of them.
 */
const N = 66; // 22 threads per bar
const BARS = [{ y: 0, w: 78 }, { y: 38, w: 64 }, { y: 76, w: 78 }];
const LOCK = 0.6 * 1.18; // cut 05 card, 18% larger
const K = 1.18;

export const Signature = ({ symbolAt, hitAt, chordAt = hitAt + 24, alone = false }: { symbolAt: number; hitAt: number; chordAt?: number; alone?: boolean }) => {
  const f = useCurrentFrame();
  const end = TOTAL - B(47.5);
  // --- the E: monumental, then home. Final lockup is 1920 wide, measured like the cut 04 card ---
  const { width: W, height: H } = useVideoConfig();
  const v = H > W; // 9:16: the lockup stacks
  const big = { s: v ? 9 : 7.4 };
  const ks = v ? 1.38 : 1.32 * LOCK; // wordmark unit in px at rest
  const mark = 520 * ks, slash = 110 * K, line = 432 * K;
  const left = v ? (W - mark) / 2 : (W - (mark + slash + line)) / 2;
  const rest = { s: ks, x: left, y: H / 2 - 50 * ks - (v ? 70 : 14) };
  const home = alone ? 0 : interpolate(f, [hitAt - 14, hitAt], [0, 1], io);
  const breathe = interpolate(f, [symbolAt, hitAt], [0.93, 1.0], cl);
  const s = interpolate(home, [0, 1], [big.s * breathe, rest.s]);
  const x = interpolate(home, [0, 1], [W / 2 - 39 * big.s * breathe, rest.x]);
  const y = interpolate(home, [0, 1], [H / 2 - 50 * big.s * breathe, rest.y]);
  // --- threads ---
  const enter = (i: number) => interpolate(f, [rnd(i) * 12, rnd(i) * 12 + 16], [0, 1], out4);
  const solid = interpolate(f, [symbolAt + 24, symbolAt + 34], [0, 1], cl);
  const paths = [];
  for (let i = 0; i < N; i++) {
    const bar = Math.floor(i / 22), j = i % 22;
    const gather = interpolate(f, [symbolAt + bar * 5 + (j % 5) * 0.7, symbolAt + bar * 5 + 19 + (j % 5) * 0.7], [0, 1], io);
    const freeY = ((i + 0.5) / N) * (H + 60) - 30;
    const inY = y + (BARS[bar].y + (24 * (j + 0.5)) / 22) * s;
    const cy = freeY + (inY - freeY) * gather;
    const amp = (1 - gather) * (16 + rnd(i + 9) * 30);
    const th = 2.2 + gather * ((24 / 22) * s - 2.2 + 0.8);
    const dir = i % 2 ? 1 : -1;
    const e = enter(i);
    // ends travel in from the two sides, and pull in to the exact cut of the bar
    const cut = BARS[bar].w - 7.4 * ((j + 0.5) / 22);
    const x0 = (dir > 0 ? -60 : W + 60 - (W + 120) * e) * (1 - gather) + x * gather;
    const x1 = (dir > 0 ? -60 + (W + 120) * e : W + 60) * (1 - gather) + (x + cut * s) * gather;
    let d = "";
    const steps = gather >= 1 ? 1 : 22;
    for (let k = 0; k <= steps; k++) {
      const px = x0 + ((x1 - x0) * k) / steps;
      const py = cy + Math.sin(px / (150 + rnd(i) * 130) + i * 1.7 + f / 11) * amp;
      d += `${k ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`;
    }
    const tone = 0.72 + 0.28 * Math.max(solid, rnd(i + 3));
    paths.push(<path key={i} d={d} fill="none" strokeWidth={th} stroke={`rgb(${Math.round(255 * tone)},${Math.round(107 * tone)},${Math.round(24 * tone)})`} opacity={gather > 0 ? 1 : 0.2 + 0.5 * rnd(i + 5)} />);
  }
  const sheen = interpolate(f, [symbolAt + 26, hitAt - 12], [-30, 130], cl);
  const wipe = (i: number) => interpolate(f, [hitAt - 2 + i * 2, hitAt + 7 + i * 2], [108, 0], out4);
  const slashOn = interpolate(f, [chordAt - 8, chordAt + 2], [0, 1], out4);
  const tag = interpolate(f, [chordAt - 1, chordAt + 6], [0, 1], cl);
  const sub = interpolate(f, [chordAt + 10, chordAt + 22], [0, 1], cl);
  const stDur = symbolAt + 4;
  return (
    <AbsoluteFill style={{ backgroundColor: alone ? "transparent" : CARBON, overflow: "hidden" }}>
      {/* STATEMENT */}
      {!alone && f < stDur && (
        <>
          <AbsoluteFill style={{ opacity: interpolate(f, [0, 10], [0.5, 0.0], cl) }}><Img src={staticFile("F_FIBER_MONO.png")} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${1.25 - f * 0.003})` }} /></AbsoluteFill>
        </>
      )}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
        {solid < 1 && paths}
        {solid > 0 && (
          <g transform={`translate(${x} ${y}) scale(${s})`} opacity={solid}>
            <defs>
              <linearGradient id="sh" x1={`${sheen - 22}%`} x2={`${sheen + 22}%`} y1="0" y2="0"><stop offset="0" stopColor={ORANGE} /><stop offset=".5" stopColor="#ff9a5c" /><stop offset="1" stopColor={ORANGE} /></linearGradient>
            </defs>
            <path d={E_PATH} fill={home > 0 ? ORANGE : "url(#sh)"} />
          </g>
        )}
        {/* VORK, white, rising out of the line of the wordmark */}
        <g transform={`translate(${rest.x} ${rest.y}) scale(${rest.s})`}>
          <clipPath id="base"><rect x="80" y="-2" width="460" height="104" /></clipPath>
          <g clipPath="url(#base)">{!alone && VORK.map((d, i) => <path key={i} d={d} fill={BONE} fillRule="evenodd" transform={`translate(0 ${wipe(i)})`} />)}</g>
        </g>
      </svg>
      {!alone && f < stDur && (
        <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", textAlign: "center" }}>
          {v ? ["The future", "of work"].map((w, i) => <Line key={w} size={150} at={3 + i * 3} dur={stDur - 3 - i * 3} style={{ paddingRight: 0, marginTop: i ? -36 : 0 }}>{T(w)}</Line>) : <Line size={146} at={3} dur={stDur - 3} style={{ paddingRight: 0 }}>{T("The future of work")}</Line>}
          <Line size={v ? 162 : 292} at={10} dur={stDur - 9} style={{ paddingRight: 0, marginTop: -6 }}>
            <span style={{ ...face(v ? 162 : 292, 900), padding: "0 0.04em", backgroundImage: `url(${staticFile("T_WEAVE.jpg")})`, backgroundSize: v ? "820px" : "1500px", backgroundPosition: `${-f * 1.5}px -120px`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "brightness(1.3)" }}>{T("is woven.")}</span>
          </Line>
        </AbsoluteFill>
      )}
      {!alone && <>
      {!v && <div style={{ position: "absolute", left: rest.x + mark + slash / 2 - 1, top: rest.y + 50 * ks - 57 * K, width: 2.4, height: 114 * K, background: BONE, opacity: 0.85, transform: `rotate(24deg) scaleY(${slashOn})` }} />}
      <div style={{ position: "absolute", left: v ? 0 : rest.x + mark + slash, right: v ? 0 : undefined, textAlign: v ? "center" : undefined, top: v ? rest.y + 100 * ks + 46 : rest.y + 50 * ks - 37 * K, ...face(63 * K, 600), letterSpacing: "-0.02em", lineHeight: `${70 * K}px`, color: BONE, opacity: tag, transform: `${v ? "translateY" : "translateX"}(${interpolate(f, [chordAt - 1, chordAt + 10], [v ? 24 : -24, 0], out4)}px)` }}>Work evolved.</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: rest.y + 100 * ks + (v ? 172 : 78 * K), textAlign: "center", ...face(v ? 34 : 25 * K, 500), letterSpacing: "0.01em", color: BONE, opacity: sub * 0.62 }}>Material science. Human performance.</div>
      </>}
      {f > end && null}
    </AbsoluteFill>
  );
};
export { in3 };
