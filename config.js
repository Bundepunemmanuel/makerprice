export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://makerprice.vercel.app";

export const SITE_HOST = new URL(SITE_URL).host;
