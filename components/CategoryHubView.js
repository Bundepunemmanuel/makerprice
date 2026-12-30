import Link from "next/link";
import SeoHead from "./SeoHead";
import { SITE_URL } from "../config";
import { formatMoney } from "../lib/pricing";

export default function CategoryHubView({
  title,
  description,
  path,
  h1,
  leadText,
  cards = [],
  tableTitle,
  tableSubtitle,
  tableColumns = [],
  tableRows = [],
  notesHeading,
  notesBody,
  relatedHubs = [],
}) {
  const pageUrl = `${SITE_URL}${path}`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: h1,
    description,
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: cards.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.title,
        url: `${SITE_URL}${item.href}`,
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "MakerPrice",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: h1,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <SeoHead
        title={title}
        description={description}
        path={path}
        schemas={[collectionSchema, breadcrumbSchema]}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{h1}</span>
      </nav>

      <section className="mb-8 max-w-4xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          {h1}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
          {leadText}
        </p>
      </section>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col justify-between rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs text-mute">
                <span>{card.kicker}</span>
                {card.badge && (
                  <span className="font-mono font-semibold text-accent tabular-nums">
                    {card.badge}
                  </span>
                )}
              </div>
              <h2 className="mt-1.5 font-display text-base font-bold text-ink group-hover:text-accent">
                {card.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-mute line-clamp-2">
                {card.summary}
              </p>
            </div>
            <div className="mt-4 text-xs font-semibold text-accent">
              Open calculator →
            </div>
          </Link>
        ))}
      </section>

      {tableRows.length > 0 && (
        <section className="mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            {tableTitle}
          </h2>
          {tableSubtitle && (
            <p className="mt-1.5 text-sm text-mute">{tableSubtitle}</p>
          )}
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  {tableColumns.map((col, idx) => (
                    <th
                      key={col}
                      className={`py-2.5 pr-4 last:pr-0 ${
                        idx > 0 ? "text-right" : ""
                      }`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row) => (
                  <tr
                    key={row.href}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4">
                      <Link
                        href={row.href}
                        className="font-medium text-ink hover:text-accent hover:underline"
                      >
                        {row.label} →
                      </Link>
                    </td>
                    {row.values.map((val, i) => (
                      <td
                        key={i}
                        className={`py-3 pr-4 text-right font-mono tabular-nums last:pr-0 ${
                          i === row.values.length - 1
                            ? "font-semibold text-accent"
                            : "text-ink"
                        }`}
                      >
                        {typeof val === "number" ? formatMoney(val) : val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {notesBody && (
        <section className="mt-10 rounded-card border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            {notesHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-mute">{notesBody}</p>
        </section>
      )}

      {relatedHubs.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-display text-lg font-bold text-ink">
            Explore other directories
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {relatedHubs.map((hub) => (
              <Link
                key={hub.href}
                href={hub.href}
                className="group rounded-card border border-line bg-surface p-4 transition-colors hover:border-accent"
              >
                <div className="text-xs text-mute">Directory</div>
                <div className="mt-1 text-sm font-semibold text-ink group-hover:text-accent">
                  {hub.label} →
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
