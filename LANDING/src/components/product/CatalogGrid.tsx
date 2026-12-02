"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { asset } from "@/content/assets";
import { categories, products, type Category } from "@/content/catalog";
import type { Dictionary, Locale } from "@/content/i18n";

/** Catalog with a working category filter. Concept lines are labelled and not clickable. */
export function CatalogGrid({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [cat, setCat] = useState<Category | "all">("all");
  const list = products.filter((p) => cat === "all" || p.category === cat);
  const c = t.catalog;
  return (
    <>
      <div className="filters data" role="group" aria-label={c.filterLabel}>
        {(["all", ...categories] as const).map((k) => (
          <button key={k} type="button" aria-pressed={cat === k} onClick={() => setCat(k)}>
            {c.filters[k]}
          </button>
        ))}
      </div>
      <ul className="cat-grid" aria-live="polite">
        {list.map((p) => {
          const txt = c.products[p.slug];
          const a = p.cover ? asset(p.cover) : null;
          const inner = (
            <>
              <div className="card__media" data-kind={!a ? "empty" : p.status === "concept" ? "concept" : "product"}>
                {a ? (
                  <Image
                    className={a.cutout ? "cutout" : ""}
                    src={a.cutout?.src ?? a.src}
                    width={a.width}
                    height={a.height}
                    alt={a.alt[locale]}
                    sizes={a.cutout ? "(max-width: 820px) 80vw, 30vw" : `${a.width}px`}
                    style={a.cutout ? undefined : { width: a.width, height: "auto", maxWidth: "100%" }}
                  />
                ) : (
                  <span className="data">{t.common.noVisual}</span>
                )}
              </div>
              <div className="card__meta">
                <h2 className="card__name display">{txt.name}</h2>
                <span className="chip">{p.status === "development" ? t.common.inDevelopment : t.common.conceptLine}</span>
              </div>
              <p className="data">{txt.kind}</p>
              <p>{txt.d}</p>
              {p.hasPage && <span className="btn">{c.view}</span>}
            </>
          );
          return (
            <li key={p.slug}>
              {p.hasPage ? (
                <Link className="card" href={`/${locale}/products/${p.slug}`}>
                  {inner}
                </Link>
              ) : (
                <div className="card">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
