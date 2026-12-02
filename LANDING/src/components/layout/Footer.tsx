import Link from "next/link";
import { Wordmark } from "@/components/brand/Wordmark";
import { Reveal } from "@/components/ui/Reveal";
import type { Dictionary, Locale } from "@/content/i18n";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const base = `/${locale}`;
  return (
    <footer className="site-footer t-deep">
      <div className="wrap">
        {/* closing gesture: as the footer arrives, the three bands of the E light up in signal orange */}
        <Reveal className="site-footer__mark">
          <Wordmark accent aria-hidden="true" title="" />
        </Reveal>
        <div className="site-footer__grid">
          <div>
            <p className="lead">Work evolved.</p>
            <p className="data" style={{ color: "var(--dim)", marginTop: 12 }}>
              {t.footer.platform}
            </p>
          </div>
          <nav aria-label={t.footer.explore}>
            <p className="data" style={{ color: "var(--dim)", marginBottom: 10 }}>
              {t.footer.explore}
            </p>
            <Link href={`${base}#technology`}>{t.nav.technology}</Link>
            <Link href={`${base}/products`}>{t.nav.products}</Link>
            <Link href={`${base}#industries`}>{t.nav.industries}</Link>
            <Link href={`${base}#contact`}>{t.nav.contact}</Link>
          </nav>
          <div>
            <p className="data" style={{ color: "var(--dim)", marginBottom: 10 }}>
              {t.footer.platformTitle}
            </p>
            {t.system.architecture.map((a) => (
              <p key={a.t} style={{ padding: "5px 0" }}>
                {a.t}
              </p>
            ))}
            <p className="data" style={{ color: "var(--dim)", marginTop: 10 }}>
              {t.system.architectureLabel}
            </p>
          </div>
        </div>
        <p className="site-footer__legal">{t.footer.legal}</p>
        <div className="site-footer__base data" style={{ marginTop: 28 }}>
          <span>{t.footer.rights}</span>
          <span>{t.footer.credit}</span>
          <a href="#main">{t.footer.top}</a>
        </div>
      </div>
    </footer>
  );
}
