import { Composition } from "remotion";
import { HeroFilm, HeroLoop } from "./HeroFilm";
import { HERO_TOTAL } from "./hero";
import { Cut05 } from "./cut05/Cut05";
import { Cut06 } from "./cut06/Cut06";
import { Durability as Durability06, ProductSpace as Product06 } from "./cut06/Scenes";
import { Signature as Signature06 } from "./cut06/Signature";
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
    <Composition id="Cut06" component={Cut06} defaultProps={{ pub: false, heat: "E05_HEAT.jpg", aerial: "E11_AERIAL.jpg", grain: true }} durationInFrames={TOTAL05} fps={FPS} width={1920} height={1080} />
    {/* the final film reframed 9:16. Always public: no multiplier */}
    <Composition id="Cut06Vertical" component={Cut06} defaultProps={{ pub: true, heat: "E05_HEAT.jpg", aerial: "E11_AERIAL.jpg", grain: true }} durationInFrames={TOTAL05} fps={FPS} width={1080} height={1920} />
    {/* campaign exports: the E alone on alpha, and clean stills */}
    <Composition id="SymbolE" component={Signature06} defaultProps={{ symbolAt: 24, hitAt: 92, alone: true }} durationInFrames={104} fps={FPS} width={1920} height={1080} />
    <Composition id="KvNumber" component={Durability06} defaultProps={{ dur: 200, pub: false, clean: true }} durationInFrames={60} fps={FPS} width={1920} height={1080} />
    <Composition id="KvProduct" component={Product06} defaultProps={{ dur: 85, lit: 48 }} durationInFrames={85} fps={FPS} width={1920} height={1080} />
  </>
);
