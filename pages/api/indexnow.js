import { SITE_URL, SITE_HOST } from "../../config";
import { getAllCalculatorSlugs } from "../../lib/catalog";

export default async function handler(req, res) {
  if (req.method !== "POST" && req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const key = "8e5cbb455db8428f8a37836e2f37d026";
  const staticPaths = [
    "",
    "laser-calculators",
    "3d-printing-calculators",
    "machine-rates",
    "marketplace-fees",
    "machine-rate-calculator",
    "etsy-fee-calculator",
    "methodology",
    "about",
  ];
  const allUrls = [...staticPaths, ...getAllCalculatorSlugs()].map((slug) =>
    slug ? `${SITE_URL}/${slug}` : `${SITE_URL}/`
  );

  try {
    const response = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        host: SITE_HOST,
        key,
        keyLocation: `${SITE_URL}/${key}.txt`,
        urlList: allUrls,
      }),
    });

    return res.status(response.status).json({
      success: response.ok,
      submitted: allUrls.length,
    });
  } catch (err) {
    return res.status(502).json({
      success: false,
      error: "Failed to reach IndexNow API",
    });
  }
}
