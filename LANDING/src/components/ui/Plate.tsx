import Image from "next/image";
import { asset } from "@/content/assets";
import type { Dictionary, Locale } from "@/content/i18n";

type Props = {
  id: string;
  locale: Locale;
  t: Dictionary["common"];
  caption?: string;
  index?: string;
  className?: string;
  sizes?: string;
  /** cap the rendered width (CSS px). Defaults to the native width: never upscaled. */
  max?: number;
};

/**
 * Concept image with its status always visible. Preview crops are capped at
 * their native pixel width so they are never presented as high resolution.
 */
export function Plate({ id, locale, t, caption, index, className = "", sizes, max }: Props) {
  const a = asset(id);
  const cap = Math.min(max ?? a.width, a.width);
  return (
    <figure className={`plate ${className}`} data-status={a.status} style={{ maxWidth: cap }}>
      <div className="plate__frame">
        <Image src={a.src} width={a.width} height={a.height} alt={a.alt[locale]} sizes={sizes ?? `${cap}px`} quality={90} />
      </div>
      <figcaption className="data">
        <b>
          {index ? `${index} ` : ""}
          {caption}
        </b>
        <span>{a.status === "preview" ? t.preview : t.concept}</span>
      </figcaption>
    </figure>
  );
}
