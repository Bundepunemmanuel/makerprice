import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />
        <link rel="icon" type="image/png" sizes="192x192" href="/logo-192.png?v=2" />
        <link rel="apple-touch-icon" href="/logo-192.png?v=2" />
        <meta name="theme-color" content="#f6f7f9" />
        <meta
          name="google-site-verification"
          content="GebhthpaloXSjRSxS5caStnehvOmuPm8MWP-W4krm2Q"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
