import type { SVGProps } from "react";

/**
 * EVORK wordmark, direction A "Band" (provisional, V01).
 * The E is three bands with no stem: reflective tape, weft, and the
 * three scales of the brand (garment, weave, fiber). Band ends are cut
 * on the same diagonal as the V and the legs of R and K.
 * Geometry mirrors BRAND/wordmarks/evork-wordmark-a-band.svg.
 */
export function Wordmark({ title = "EVORK", accent = false, ...props }: SVGProps<SVGSVGElement> & { title?: string; accent?: boolean | "on" }) {
  return (
    <svg viewBox="0 0 520 100" fill="currentColor" role="img" aria-label={title} {...props} className={`${props.className ?? ""}${accent === "on" ? " wm--on" : accent ? " wm--accent" : ""}`}>
      <g>
        {/* the E is the monogram and the brand's own graphic element. accent="on": always orange (tone-aware, see .wm--on);
            accent: lights up when its parent enters the viewport (footer). Geometry never changes, only the fill. */}
        <path className="wm__band" style={{ "--i": 0 } as React.CSSProperties} d="M0 0h78l-7.4 24H0z" />
        <path className="wm__band" style={{ "--i": 1 } as React.CSSProperties} d="M0 38h64l-7.4 24H0z" />
        <path className="wm__band" style={{ "--i": 2 } as React.CSSProperties} d="M0 76h78l-7.4 24H0z" />
        <path d="M84 0h28l22 64 22-64h28l-36 100h-28z" />
        <path
          fillRule="evenodd"
          d="M232 0h36a40 40 0 0 1 40 40v20a40 40 0 0 1-40 40h-36a40 40 0 0 1-40-40V40a40 40 0 0 1 40-40zm2 24a18 18 0 0 0-18 18v16a18 18 0 0 0 18 18h32a18 18 0 0 0 18-18V42a18 18 0 0 0-18-18z"
        />
        <path
          fillRule="evenodd"
          d="M324 0h58a33 33 0 0 1 12.6 63.5L416 100h-28.5l-18-34H348v34h-24zm24 24v19h32a9.5 9.5 0 0 0 0-19z"
        />
        <path d="M428 0h24v100h-24zM486 0h31l-41 47 44 53h-31l-37-45v-16z" />
      </g>
    </svg>
  );
}

/** Three-band E: monogram, favicon, label, embroidery tab. */
export function BandMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 78 100" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M0 0h78l-7.4 24H0zM0 38h64l-7.4 24H0zM0 76h78l-7.4 24H0z" />
    </svg>
  );
}
