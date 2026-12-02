import Image from "next/image";
import { notFound } from "next/navigation";
import { Wordmark } from "@/components/brand/Wordmark";
import { asset } from "@/content/assets";
import { getDictionary, isLocale, locales } from "@/content/i18n";

/**
 * Styleframes: five fixed 16:9 compositions (1920 x 1080) built with the same
 * tokens, type and assets as the landing. They are the visual contract for
 * the brand film (MOTION/BRAND_FILM_HANDOFF.md) and are captured to
 * BRAND/styleframes by scripts/capture.mjs. Not linked from the site.
 */
const frames = ["hero", "human", "matter", "product", "collection"] as const;
type Frame = (typeof frames)[number];
type Params = { params: Promise<{ locale: string; frame: string }> };

export function generateStaticParams() {
  return locales.flatMap((locale) => frames.map((frame) => ({ locale, frame })));
}
export const dynamicParams = false;
export const metadata = { robots: { index: false, follow: false } };

function Cut({ id, className }: { id: string; className?: string }) {
  const a = asset(id);
  // eslint-disable-next-line @next/next/no-img-element
  return <img className={className} src={a.cutout!.src} width={a.width} height={a.height} alt="" />;
}

export default async function Styleframe({ params }: Params) {
  const { locale, frame } = await params;
  if (!isLocale(locale) || !(frames as readonly string[]).includes(frame)) notFound();
  const t = getDictionary(locale);
  const f = frame as Frame;
  const n = frames.indexOf(f) + 1;
  const a05 = asset("EVK_05_FABRIC_ARCHITECTURE");
  const a06 = asset("EVK_06_FIBER_STRUCTURE");

  return (
    <main id="main" className={`sf sf--${f}`}>
      <div className="sf__canvas">
        {f === "hero" && (
          <>
            <div className="hero__bg" />
            <div className="hero__floor" />
            <p className="display sf-hero__type">
              <span>Work</span>
              <span>Evolved.</span>
            </p>
            <Cut id="EVK_01_HERO_PRODUCT" className="sf-hero__suit" />
            <p className="lead sf-hero__sub">{t.hero.sub}</p>
          </>
        )}
        {f === "human" && (
          <>
            <p className="display sf-human__type">
              <span>Built around</span>
              <span>the human.</span>
            </p>
            <div className="sf-human__sheet">
              {["EVK_09_THE_HUMAN", "EVK_11_MOVEMENT", "EVK_10_HUMAN_DIVERSITY", "EVK_12_THE_TEAM"].map((id) => {
                const a = asset(id);
                return (
                  <figure key={id} className="plate" data-status="preview">
                    <div className="plate__frame">
                      <Image src={a.src} width={a.width} height={a.height} alt="" unoptimized />
                    </div>
                    <figcaption className="data">
                      <b>{id.slice(4, 6)}</b>
                      <span>{t.common.preview}</span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
            <p className="lead sf-human__lead">{t.human.lead}</p>
          </>
        )}
        {f === "matter" && (
          <>
            <div className="sf-matter__weave">
              <Image src={a05.src} width={a05.width} height={a05.height} alt="" unoptimized />
            </div>
            <div className="sf-matter__fiber">
              <Image src={a06.src} width={a06.width} height={a06.height} alt="" unoptimized />
            </div>
            <p className="display sf-matter__type">
              <span>It starts</span>
              <span>with the</span>
              <span>material.</span>
            </p>
            <ol className="data sf-matter__rail">
              <li>{t.material.rail.garment}</li>
              <li>{t.material.rail.weave}</li>
              <li>{t.material.rail.fiber}</li>
            </ol>
          </>
        )}
        {f === "product" && (
          <>
            <span className="display sf-product__numeral">01</span>
            <Cut id="EVK_03_PRODUCT_REAR" className="sf-product__suit sf-product__suit--l" />
            <Cut id="EVK_01_HERO_PRODUCT" className="sf-product__suit sf-product__suit--c" />
            <Cut id="EVK_02_PRODUCT_PERSPECTIVE" className="sf-product__suit sf-product__suit--r" />
            <p className="display sf-product__type">
              <span>EVORK 01.</span>
              <span>The first</span>
              <span>generation.</span>
            </p>
          </>
        )}
        {f === "collection" && (
          <>
            <div className="sf-collection__img">
              <Image src={asset("EVK_04_COLOR_SYSTEM").src} width={1672} height={941} alt="" unoptimized />
            </div>
            <p className="display sf-collection__type">
              <span>One system.</span>
              <span>Multiple colors.</span>
            </p>
          </>
        )}
        <div className="sf__chrome data">
          <Wordmark />
          <span>
            Styleframe 0{n} / 05 · {f}
          </span>
          <span>{t.common.conceptRender} · V01</span>
        </div>
      </div>
    </main>
  );
}
