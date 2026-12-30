import Link from "next/link";
import { SITE_NAME } from "../config";
import { getPagesByCategory } from "../lib/catalog";

export default function Footer() {
  const laserPages = getPagesByCategory("laser");
  const printPages = getPagesByCategory("3d");
  const channelPages = getPagesByCategory("channels");
  const machinePages = getPagesByCategory("machines");

  return (
    <footer className="no-print mt-20 border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight text-ink"
            >
              <img
                src="/logo.png?v=2"
                alt="MakerPrice logo"
                width={26}
                height={26}
                className="h-[26px] w-[26px] rounded-md"
              />
              <span>{SITE_NAME}</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-mute">
              Practical pricing and quoting tools for desktop laser engraving
              and 3D printing shops. Free to use, no login required.
            </p>
          </div>

          <div>
            <Link
              href="/laser-calculators"
              className="mb-3 inline-block text-xs font-semibold text-ink hover:text-accent"
            >
              Laser Engraving →
            </Link>
            <ul className="space-y-2 text-sm text-mute">
              {laserPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:text-accent transition-colors">
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href="/3d-printing-calculators"
              className="mb-3 inline-block text-xs font-semibold text-ink hover:text-accent"
            >
              3D Printing →
            </Link>
            <ul className="space-y-2 text-sm text-mute">
              {printPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:text-accent transition-colors">
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href="/machine-rates"
              className="mb-3 inline-block text-xs font-semibold text-ink hover:text-accent"
            >
              Machine Rates →
            </Link>
            <ul className="space-y-2 text-sm text-mute">
              <li>
                <Link href="/machine-rate-calculator" className="hover:text-accent transition-colors">
                  Custom Machine Rate
                </Link>
              </li>
              {machinePages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:text-accent transition-colors">
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Link
              href="/marketplace-fees"
              className="mb-3 inline-block text-xs font-semibold text-ink hover:text-accent"
            >
              Channels & Guides →
            </Link>
            <ul className="space-y-2 text-sm text-mute">
              <li>
                <Link href="/etsy-fee-calculator" className="hover:text-accent transition-colors">
                  Etsy & Channel Fees
                </Link>
              </li>
              {channelPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="hover:text-accent transition-colors">
                    {p.shortTitle}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/methodology" className="hover:text-accent transition-colors">
                  Pricing Methodology
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent transition-colors">
                  About MakerPrice
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-mute">
          <p>© {new Date().getFullYear()} {SITE_NAME}. Estimates only — verify tax, shipping, and current marketplace fee schedules.</p>
          <p>Laser Engraving · 3D Printing · Small-Shop Quoting</p>
        </div>
      </div>
    </footer>
  );
}
