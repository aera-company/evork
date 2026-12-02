import type { ReactNode } from "react";

type Props = {
  id?: string;
  theme: "carbon" | "deep" | "mineral" | "graphite" | "orange";
  className?: string;
  children: ReactNode;
  label?: string;
};

/** A chapter of the story. Declares its theme and the header tone above it. */
export function Chapter({ id, theme, className = "", children, label }: Props) {
  const tone = theme === "mineral" || theme === "orange" ? "light" : "dark";
  return (
    <section id={id} className={`chapter t-${theme} ${className}`} data-tone={tone} aria-label={label}>
      {children}
    </section>
  );
}

export function ChapterMark({ n, label }: { n: string; label: string }) {
  return (
    <p className="data chapter__mark">
      <span>{n}</span> {label}
    </p>
  );
}
