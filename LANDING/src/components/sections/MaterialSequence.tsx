import { Chapter } from "@/components/ui/Chapter";
import { Plate } from "@/components/ui/Plate";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary, Locale } from "@/content/i18n";

/** Body of chapter 02. The pinned opening (match cut, scale rail) lives in HeroSequence. */
export function MaterialSequence({ locale, t }: { locale: Locale; t: Dictionary }) {
  const m = t.material;
  return (
    <Chapter theme="mineral" className="material" label={m.chapter}>
      <div className="wrap material__grid">
        <Reveal as="p" mode="rise" className="material__lead lead">
          {m.lead}
        </Reveal>
        <div className="material__main">
          <Reveal as="p" mode="rise" className="body">
            {m.p1}
          </Reveal>
          <Reveal as="ul" className="layers">
            {m.layers.map((l, i) => (
              <li key={l.k} data-reveal="child" style={{ "--i": i } as React.CSSProperties}>
                <span className="data">{l.k}.</span>
                <h3>{l.t}</h3>
                <p>{l.d}</p>
              </li>
            ))}
          </Reveal>
        </div>
        <Reveal mode="rise" className="slot">
          <p className="data">{m.tech.label}</p>
          <p className="slot__value display">{m.tech.value}</p>
          <p className="slot__note">{m.tech.note}</p>
        </Reveal>
        <div className="material__plates">
          <Reveal mode="rise">
            <Plate id="EVK_07_MATERIAL_IN_MOTION" locale={locale} t={t.common} index="07" caption={m.plates.motion} />
          </Reveal>
          <Reveal mode="rise" i={1}>
            <Plate id="EVK_08_CONSTRUCTION_DETAIL" locale={locale} t={t.common} index="08" caption={m.plates.detail} />
          </Reveal>
        </div>
      </div>
    </Chapter>
  );
}
