import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Finish, ShotView } from "../HeroFilm";
import { B, CHORD2, HIT, TOTAL } from "./grid";
import { Aerial, Durability, Flame, Lightweight, Monument, Odor, ProductSpace, Slide } from "./Scenes";
import { Signature } from "./Signature";
import { SHOTS05 } from "./shots";
import { Chapter } from "./Type";

export type Cut06Props = { pub: boolean; heat: string; aerial: string; grain?: boolean };

export const Cut06 = ({ pub, heat, aerial, grain = true }: Cut06Props) => {
  const f = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const S = (a: number, b: number, el: React.ReactNode) => <Sequence from={a} durationInFrames={b - a}>{el}</Sequence>;
  return (
    <AbsoluteFill style={{ backgroundColor: "#050607" }}>
      <Audio src={staticFile(pub ? "cut06_mix_public.wav" : "cut06_mix.wav")} />
      {SHOTS05.map((s, i) => (
        <Sequence key={i} from={s.at} durationInFrames={s.dur}>{s.src === "AERIAL" ? <Aerial dur={s.dur} src={aerial} /> : <ShotView shot={s} vertical={height > width} />}</Sequence>
      ))}
      {S(B(1.5), B(7), <Lightweight dur={B(7) - B(1.5)} split={B(4.5) - B(1.5)} />)}
      {S(B(7), B(13), <Odor dur={B(13) - B(7)} split={B(10) - B(7)} />)}
      {S(B(13), B(19), <Flame dur={B(19) - B(13)} split={B(16) - B(13)} heat={heat} />)}
      {S(B(19), B(27), <Durability dur={B(27) - B(19)} pub={pub} />)}
      {S(B(35.5), B(39.5), <Monument dur={B(39.5) - B(35.5)} />)}
      {S(B(39.5), B(45) + 10, <ProductSpace dur={B(45) - B(39.5)} lit={B(43) - B(39.5)} />)}
      {S(B(45) , B(46) + 9, <Slide src="E01_LOW_ANGLE.jpg" dur={B(46) - B(45)} from={100} focus="50% 30%" px={48.5} z0={1.45} z1={1.05} />)}
      {S(B(46), B(46.75) + 9, <Slide src="E08_NAVY.jpg" dur={B(46.75) - B(46)} from={-100} focus="82% 40%" px={75} z0={1.5} z1={1.2} />)}
      {S(B(46.75), B(47.5), <Slide src="E02_BACK_FLASH.jpg" dur={B(47.5) - B(46.75)} from={100} focus="68% 40%" px={76} z0={1.5} z1={1.15} />)}
      {f < B(47.5) && (grain ? <Finish /> : <AbsoluteFill style={{ background: "radial-gradient(120% 90% at 55% 45%,transparent 55%,rgba(5,6,7,.5) 100%)" }} />)}
      {S(B(47.5), TOTAL, <Signature symbolAt={B(51) - B(47.5)} hitAt={HIT - B(47.5)} chordAt={CHORD2 - B(47.5)} />)}
      {S(B(-21), B(-16), <Chapter text="Fiber" dur={B(-16) - B(-21)} />)}
      {S(B(-13), B(-9), <Chapter text="Weave" dur={B(-9) - B(-13)} />)}
      {S(B(-6.5), B(-2), <Chapter text="Engineering" size={168} dur={B(-2) - B(-6.5)} />)}
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: interpolate(f, [0, 8], [1, 0], { extrapolateRight: "clamp" }) }} />
    </AbsoluteFill>
  );
};
