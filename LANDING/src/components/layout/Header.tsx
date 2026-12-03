"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { onScrollFrame } from "@/lib/scroll";
import { Wordmark } from "@/components/brand/Wordmark";
import { locales, type Dictionary, type Locale } from "@/content/i18n";

type Props = { locale: Locale; t: Dictionary["nav"] };

export function Header({ locale, t }: Props) {
  const pathname = usePathname() ?? `/${locale}`;
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);

  // The header reads the tone of whatever chapter sits under it ([data-tone]).
  useEffect(() => {
    let tone = "";
    return onScrollFrame(() => {
      let next = "dark";
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 36 && r.bottom > 36) next = el.dataset.tone ?? "dark";
      });
      if (next !== tone && bar.current) {
        tone = next;
        bar.current.dataset.tone = next;
      }
    });
  }, [pathname]);
  const base = `/${locale}`;
  const links = [
    { href: `${base}#technology`, label: t.technology },
    { href: `${base}/products`, label: t.products },
    { href: `${base}#industries`, label: t.industries },
    { href: `${base}#about`, label: t.about },
    { href: `${base}#contact`, label: t.contact },
  ];
  const swap = (l: Locale) => pathname.replace(/^\/(pt|en)(?=\/|$)/, `/${l}`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const lang = (
    <div className="lang data" role="group" aria-label={t.language}>
      {locales.map((l) => (
        <Link key={l} href={swap(l)} hrefLang={l} aria-current={l === locale ? "true" : undefined} onClick={() => setOpen(false)}>
          {l.toUpperCase()}
        </Link>
      ))}
    </div>
  );

  return (
    <>
      <a className="skip data" href="#main">
        {t.skip}
      </a>
      <header ref={bar} className="site-header data" data-tone="dark">
        <Link className="site-header__brand" href={base} aria-label={t.home}>
          <Wordmark accent="on" />
        </Link>
        <nav className="site-nav" aria-label="Primary">
          {links.slice(0, 4).map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="site-header__tools">
          {lang}
          <Link className="site-header__cta" href={`${base}#contact`}>
            {t.cta}
          </Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(true)}>
            {t.menu}
          </button>
        </div>
      </header>
      <div id="site-menu" className="menu" data-open={open} aria-hidden={!open} inert={!open}>
        <button type="button" className="menu__close data" onClick={() => setOpen(false)}>
          {t.close}
        </button>
        <nav aria-label="Menu">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="display" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        {lang}
      </div>
    </>
  );
}
