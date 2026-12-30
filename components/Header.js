import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { SITE_NAME } from "../config";

const NAV_LINKS = [
  { href: "/laser-engraving-pricing-calculator", label: "Laser" },
  { href: "/3d-printing-cost-calculator", label: "3D Print" },
  { href: "/machine-rate-calculator", label: "Machine Rate" },
  { href: "/etsy-fee-calculator", label: "Etsy Fees" },
  { href: "/methodology", label: "Methodology" },
];

export default function Header() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-20 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-ink transition-colors hover:text-accent"
        >
          <img
            src="/logo.png?v=2"
            alt="MakerPrice logo"
            width={28}
            height={28}
            className="h-7 w-7 rounded-md"
          />
          <span>{SITE_NAME}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => {
            const active = router.asPath.split("?")[0] === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors ${
                  active
                    ? "text-accent underline decoration-accent decoration-2 underline-offset-8"
                    : "text-mute hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/#calculator"
            className="hidden whitespace-nowrap shrink-0 rounded-lg bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accentDark sm:inline-block"
          >
            Quote Builder
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink md:hidden"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <path d="M6 6l12 12" />
                  <path d="M18 6l-12 12" />
                </>
              ) : (
                <>
                  <path d="M4 7h16" />
                  <path d="M4 12h16" />
                  <path d="M4 17h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-line bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = router.asPath.split("?")[0] === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    active ? "bg-accentSoft text-accent" : "text-ink hover:bg-subtle"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#calculator"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-lg bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-accentDark"
            >
              Quote Builder
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
