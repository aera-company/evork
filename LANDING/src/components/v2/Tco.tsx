"use client";

import { useMemo, useState } from "react";
import type { Dictionary, Locale } from "@/content/i18n";

/**
 * Durability as a business argument. The simulator only does arithmetic on
 * what the visitor types: cost per year = garments x unit price x 12 / service
 * life in months. No EVORK price, lifespan or saving is stated anywhere.
 */
const num = (v: string) => {
  const n = parseFloat(v.replace(",", "."));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

export function Tco({ locale, t }: { locale: Locale; t: Dictionary }) {
  const c = t.v2.tco;
  const s = c.sim;
  const EXAMPLE = { pieces: "100", priceA: "200", lifeA: "12", priceB: "260", lifeB: "24" };
  const [v, setV] = useState(EXAMPLE);
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((p) => ({ ...p, [k]: e.target.value }));
  const fmt = useMemo(() => new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US", { maximumFractionDigits: 2 }), [locale]);

  const pieces = num(v.pieces);
  const row = (price: string, life: string) => {
    const p = num(price), l = num(life);
    return { year: l ? (pieces * p * 12) / l : 0, month: l ? p / l : 0 };
  };
  const a = row(v.priceA, v.lifeA), b = row(v.priceB, v.lifeB);
  const diff = Math.abs(a.year - b.year);
  const max = Math.max(a.year, b.year, 1);
  const valid = pieces > 0 && a.year > 0 && b.year > 0;
  const field = (id: keyof typeof v, label: string) => (
    <label className="tco__field">
      <span className="data">{label}</span>
      <input inputMode="decimal" value={v[id]} onChange={set(id)} aria-label={label} aria-invalid={num(v[id]) === 0} />
    </label>
  );

  return (
    <section className="tco t-mineral" data-tone="light" aria-label={c.lines.join(" ")}>
      <div className="wrap tco__grid">
        <div className="tco__text">
          <p className="data tco__label">{c.label}</p>
          <h2 className="display">
            {c.lines.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </h2>
          <p className="tco__body">{c.body}</p>
          <ul className="data tco__points">
            {c.points.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>

        <div className="tco__sim">
          <p className="data tco__simtitle">{s.title}</p>
          {field("pieces", s.pieces)}
          <div className="tco__cols">
            <fieldset>
              <legend className="data">{s.a}</legend>
              {field("priceA", s.price)}
              {field("lifeA", s.life)}
            </fieldset>
            <fieldset>
              <legend className="data">{s.b}</legend>
              {field("priceB", s.price)}
              {field("lifeB", s.life)}
            </fieldset>
          </div>
          <div className="tco__out" aria-live="polite">
            {[
              { k: s.a, r: a },
              { k: s.b, r: b },
            ].map(({ k, r }) => (
              <div className="tco__bar" key={k}>
                <p className="data">
                  <span>{k}</span>
                  <span>
                    {s.perYear}: <b>{fmt.format(r.year)}</b>
                  </span>
                </p>
                <div className="tco__track">
                  <i style={{ width: `${(r.year / max) * 100}%` }} />
                </div>
                <p className="data tco__sub">
                  {s.perMonth}: {fmt.format(r.month)}
                </p>
              </div>
            ))}
            <p className="tco__diff">
              {!valid ? (
                s.invalid
              ) : diff < 0.005 ? (
                s.same
              ) : (
                <>
                  <span className="data">{s.diff}</span>
                  <b className="display">{fmt.format(diff)}</b>
                  <span className="data">
                    {s.cheaper} {a.year < b.year ? "A" : "B"}
                  </span>
                </>
              )}
            </p>
          </div>
          <p className="data tco__formula">{s.formula}</p>
          <div className="tco__assume">
            <p className="data">{s.assumptionsTitle}</p>
            <ul>
              {s.assumptions.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
          <p className="data tco__note">{s.note}</p>
          <p className="data tco__note">
            {s.hint}{" "}
            <button type="button" className="tco__reset" onClick={() => setV(EXAMPLE)}>
              {s.reset}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
