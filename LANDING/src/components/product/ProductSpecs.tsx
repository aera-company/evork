import type { Dictionary } from "@/content/i18n";

/** Specification list with honest slots: `null` renders as pending documentation. */
export function ProductSpecs({ t }: { t: Dictionary }) {
  return (
    <dl className="specs">
      {t.product.specs.map((s) => (
        <div key={s.l}>
          <dt className="data">{s.l}</dt>
          <dd>{s.v ?? <span className="chip chip--plain">{t.common.pending}</span>}</dd>
        </div>
      ))}
    </dl>
  );
}
