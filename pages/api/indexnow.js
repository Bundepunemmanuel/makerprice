import { SITE_URL, SITE_HOST } from "../../config";

export default async function handler(req, res) {
  const key = "8e5cbb455db8428f8a37836e2f37d026";

  const urls = [`${SITE_URL}/`];

  const response = await fetch("https://api.indexnow.org/IndexNow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      host: SITE_HOST,
      key,
      keyLocation: `${SITE_URL}/${key}.txt`,
      urlList: urls,
    }),
  });

  res.status(response.status).json({
    success: response.ok,
  });
    }
