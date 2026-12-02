import { Composition } from "remotion";
import { HeroFilm, HeroLoop } from "./HeroFilm";
import { HERO_TOTAL } from "./hero";
import { Cut05 } from "./cut05/Cut05";
import { TOTAL as TOTAL05 } from "./cut05/grid";
import { Teaser } from "./Teaser";
import { TEASER_TOTAL } from "./teaserCut";
import { FPS, TOTAL } from "./timeline";

export const Root = () => (
  <>
    {/* calm loop for the landing hero */}
    <Composition id="HeroLoop" component={HeroLoop} durationInFrames={HERO_TOTAL} fps={FPS} width={1920} height={1080} />
    {/* same loop cropped for phones */}
    <Composition id="HeroLoopVertical" component={HeroLoop} defaultProps={{ vertical: true }} durationInFrames={HERO_TOTAL} fps={FPS} width={1080} height={1920} />
    {/* fast cut, base of the teaser with soundtrack */}
    <Composition id="HeroFilm" component={HeroFilm} durationInFrames={TOTAL} fps={FPS} width={1920} height={1080} />
    {/* campaign teaser with soundtrack */}
    <Composition id="Teaser" component={Teaser} durationInFrames={TEASER_TOTAL} fps={FPS} width={1920} height={1080} />
    {/* the same cut, reframed 9:16 for phones, Reels and Stories */}
    <Composition id="TeaserVertical" component={Teaser} defaultProps={{ vertical: true }} durationInFrames={TEASER_TOTAL} fps={FPS} width={1080} height={1920} />
    {/* CUT 05, director's cut. pub: variant without the unproven multiplier */}
    <Composition id="Cut05" component={Cut05} defaultProps={{ pub: false, heat: "E05_HEAT.jpg", aerial: "E11_AERIAL.jpg" }} durationInFrames={TOTAL05} fps={FPS} width={1920} height={1080} />
  </>
);
