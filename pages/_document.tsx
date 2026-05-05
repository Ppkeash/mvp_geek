import { Html, Head, Main, NextScript } from "next/document";

const title = "GEEK DROP — Ropa Anime & Streetwear";
const desc =
  "GEEK DROP: Tu tienda de ropa anime y geek con estilo cyberpunk. Ediciones limitadas de streetwear inspirado en tus mundos favoritos.";
const keywords = "GEEK DROP, Ropa Anime, Streetwear, Cyberpunk Fashion, Geek Clothing, Manga";

export default function Document() {
  return (
    <Html lang="es">
      <Head>
        <meta content="IE=edge" httpEquiv="X-UA-Compatible" />

        {/* Chainzoku — Druk Heavy substitute (Bebas Neue) + body font */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;700;900&display=swap"
          rel="stylesheet"
        />

        <meta content={desc} name="description" key="description" />
        <meta content={keywords} name="keywords" key="keywords" />

        <meta content="follow, index" name="robots" />
        <meta content="#1c1616" name="theme-color" />
        <meta content="#1c1616" name="msapplication-TileColor" />

        {/* Favicon — SVG logo */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link
          href="/favicons/apple-touch-icon.png"
          rel="apple-touch-icon"
          sizes="180x180"
        />

        {/* Open Graph */}
        <meta property="og:url" content="https://geekdrop.store" />
        <link rel="canonical" href="https://geekdrop.store" />
        <meta property="og:site_name" content="GEEK DROP" />
        <meta property="og:description" content={desc} key="og_description" />
        <meta property="og:title" content={title} key="og_title" />
        <meta property="og:type" content="website" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} key="twitter_title" />
        <meta
          name="twitter:description"
          content={desc}
          key="twitter_description"
        />

        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black" />
      </Head>
      <body style={{ backgroundColor: "#1c1616", overflowX: "hidden" }}>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
