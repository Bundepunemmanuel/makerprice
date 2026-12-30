import { getAllCalculatorSlugs } from "../lib/catalog";
import { SITE_URL, LAST_MODIFIED } from "../config";

const STATIC_ROUTES = [
  { path: "", priority: "1.0", changefreq: "weekly" },
  { path: "laser-calculators", priority: "0.9", changefreq: "weekly" },
  { path: "3d-printing-calculators", priority: "0.9", changefreq: "weekly" },
  { path: "machine-rates", priority: "0.9", changefreq: "weekly" },
  { path: "marketplace-fees", priority: "0.9", changefreq: "weekly" },
  { path: "machine-rate-calculator", priority: "0.9", changefreq: "monthly" },
  { path: "etsy-fee-calculator", priority: "0.9", changefreq: "monthly" },
  { path: "methodology", priority: "0.6", changefreq: "monthly" },
  { path: "about", priority: "0.5", changefreq: "monthly" },
];

function generateSitemap(calculatorSlugs) {
  const dynamicRoutes = calculatorSlugs.map((slug) => ({
    path: slug,
    priority:
      slug === "laser-engraving-pricing-calculator" ||
      slug === "3d-printing-cost-calculator"
        ? "0.9"
        : "0.8",
    changefreq: "monthly",
  }));

  const urls = [...STATIC_ROUTES, ...dynamicRoutes]
    .map(({ path, priority, changefreq }) => {
      const loc = path ? `${SITE_URL}/${path}` : `${SITE_URL}/`;
      return `  <url>
    <loc>${loc}</loc>
    <lastmod>${LAST_MODIFIED}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;
}

export async function getServerSideProps({ res }) {
  const sitemap = generateSitemap(getAllCalculatorSlugs());
  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
