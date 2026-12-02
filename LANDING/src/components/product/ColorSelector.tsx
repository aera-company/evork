"use client";

import Image from "next/image";
import { useState } from "react";
import { asset } from "@/content/assets";
import type { ColorId, Product } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";

type Props = { colors: NonNullable<Product["colors"]>; t: Dictionary; locale: Locale };

/**
 * Real selector over the one available visual (EVK_04): nothing is recoloured
 * or synthesised. Selecting a colour lights its garment in the lineup.
 */
export function ColorSelector({ colors, t, locale }: Props) {
  const [sel, setSel] = useState<ColorId>(colors.options[0].id);
  const a = asset(colors.asset);
  const cur = colors.options.find((o) => o.id === sel)!;
  const centre = (cur.from + cur.to) / 2;
  return (
    <div className="colors" style={{ "--c": centre, "--swatch": cur.swatch } as React.CSSProperties}>
      <div className="colors__stage">
        <div className="colors__strip">
          <Image src={a.src} width={a.width} height={a.height} alt={t.colors.alt} sizes="(max-width: 820px) 260vw, 92vw" quality={90} />
          {colors.options.map((o) => (
            <button
              key={o.id}
              type="button"
              className="colors__col"
              style={{ left: `${o.from}%`, width: `${o.to - o.from}%` }}
              aria-pressed={sel === o.id}
              aria-label={`${t.colors.label}: ${t.colors.names[o.id]}`}
              onClick={() => setSel(o.id)}
            />
          ))}
        </div>
      </div>
      <div className="colors__bar">
        <p className="colors__name" aria-live="polite">
          <span className="data">{t.colors.label}</span>
          <strong className="display">{t.colors.names[sel]}</strong>
        </p>
        <div className="swatches" role="group" aria-label={t.colors.chapter}>
          {colors.options.map((o) => (
            <button key={o.id} type="button" className="data" aria-pressed={sel === o.id} onClick={() => setSel(o.id)}>
              <i style={{ background: o.swatch }} aria-hidden="true" />
              {t.colors.names[o.id]}
            </button>
          ))}
        </div>
      </div>
      <p className="data colors__note" lang={locale}>
        {t.colors.note}
      </p>
    </div>
  );
}
