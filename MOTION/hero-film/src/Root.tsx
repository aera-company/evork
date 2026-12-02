import { Composition } from "remotion";
import { HeroFilm, HeroLoop } from "./HeroFilm";
import { HERO_TOTAL } from "./hero";
import { FPS, TOTAL } from "./timeline";

export const Root = () => (
  <>
    {/* calm loop for the landing hero */}
    <Composition id="HeroLoop" component={HeroLoop} durationInFrames={HERO_TOTAL} fps={FPS} width={1920} height={1080} />
    {/* same loop cropped for phones */}
    <Composition id="HeroLoopVertical" component={HeroLoop} defaultProps={{ vertical: true }} durationInFrames={HERO_TOTAL} fps={FPS} width={1080} height={1920} />
    {/* fast cut, base of the teaser with soundtrack */}
    <Composition id="HeroFilm" component={HeroFilm} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
  </>
);
