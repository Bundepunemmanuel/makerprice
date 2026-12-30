export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://makerprice.vercel.app";

export const SITE_HOST = new URL(SITE_URL).host;

export const SITE_NAME = "MakerPrice";

export const LAST_MODIFIED = "2026-12-30";
