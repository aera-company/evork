import type { CSSProperties } from "react";
import { Reveal } from "./Reveal";

type Props = { lines: string[]; as?: "h1" | "h2" | "h3"; className?: string; id?: string };

/** Campaign headline: each line rises out of its own mask. */
export function Headline({ lines, as = "h2", className = "", id }: Props) {
  return (
    <Reveal as={as} id={id} className={`display ${className}`}>
      {lines.map((line, i) => (
        <span className="hl__line" key={i}>
          <span style={{ "--i": i } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Reveal>
  );
}
