"use client";

import { useRef, useState } from "react";
import { ProductExperience } from "@/components/product/ProductExperience";
import type { HotspotId, Product, ViewId } from "@/content/catalog";
import type { Dictionary } from "@/content/i18n";

type Props = { product: Product; t: Dictionary; numeral?: string };

/** Views, zoom and hotspots for one product. Reused by the landing and the product page. */
export function ProductGallery({ product, t, numeral }: Props) {
  const views = product.views!;
  const [view, setView] = useState<ViewId>(views[0].id);
  const [zoom, setZoom] = useState(false);
  const [spot, setSpot] = useState<HotspotId | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const current = views.find((v) => v.id === view)!;

  const pan = (e: React.PointerEvent) => {
    if (!zoom || !stage.current) return;
    const r = stage.current.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100));
    stage.current.style.setProperty("--zx", `${x}%`);
    stage.current.style.setProperty("--zy", `${y}%`);
  };
  const pick = (v: ViewId) => {
    setView(v);
    setSpot(null);
  };

  return (
    <div className="gallery" data-zoom={zoom}>
      <div ref={stage} className="gallery__stage" onPointerMove={pan} onPointerDown={pan}>
        {numeral && (
          <span className="gallery__numeral display" aria-hidden="true">
            {numeral}
          </span>
        )}
        <div className="gallery__product">
          <ProductExperience views={views} view={view} alt={t.hero.alt} interactive={!zoom} model={product.model}>
            {!zoom &&
              current.hotspots.map((h, i) => (
                <button
                  key={h.id}
                  type="button"
                  className="hotspot data"
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  aria-pressed={spot === h.id}
                  aria-label={t.product.hotspots[h.id]}
                  onClick={() => setSpot(spot === h.id ? null : h.id)}
                >
                  <span>{i + 1}</span>
                  {spot === h.id && <em>{t.product.hotspots[h.id]}</em>}
                </button>
              ))}
          </ProductExperience>
        </div>
        {zoom && <p className="data gallery__hint">{t.product.zoomHint}</p>}
      </div>
      <div className="gallery__bar">
        <div className="views views--ink" role="group" aria-label={t.hero.viewsLabel}>
          {views.map((v, i) => (
            <button key={v.id} type="button" className="data" aria-pressed={view === v.id} onClick={() => pick(v.id)}>
              <span aria-hidden="true">0{i + 1}</span>
              {t.hero.views[v.id]}
            </button>
          ))}
        </div>
        <button type="button" className="data gallery__zoom" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? t.product.zoomOut : t.product.zoomIn}
        </button>
      </div>
      <div className="gallery__legend">
        <p className="data">{t.product.hotspotsLabel}</p>
        <ol>
          {current.hotspots.map((h, i) => (
            <li key={h.id}>
              <button type="button" aria-pressed={spot === h.id} onClick={() => setSpot(spot === h.id ? null : h.id)}>
                <span className="data">{i + 1}</span>
                {t.product.hotspots[h.id]}
              </button>
            </li>
          ))}
        </ol>
        <p className="gallery__note">{t.product.hotspotsNote}</p>
      </div>
    </div>
  );
}
