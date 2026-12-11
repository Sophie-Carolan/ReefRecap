import EmbedSize from "./embed-size";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Bigger School of Fish | Reef Recap",
  description: "Mobile-friendly reef fish identification practice, interactive dichotomous key and The Bigger School of Fish.",
  other: {
    
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body><div id="tool-content">
        <header className="site-header">
          <a className="brand" href="/" aria-label="Caribbean Reef Fish ID home">
            <img className="reef-mark" src="/reef-mark.svg" alt=""/><span className="brand-copy">
              <strong>The Bigger School of Fish</strong>
              <span>Caribbean Reef Fish ID</span>
            </span>
          </a>
          <nav aria-label="Main navigation">
            <a href="/">Practice</a>
            <a href="/key">ID Key</a>
            <a href="/submit">Contribute</a>
            <a href="/school">The Bigger School</a>
            <a href="/admin">Review</a>
          </nav>
        </header>
        {children}
<p className="photo-credits">Reference photos © their respective photographers and rights holders. No ownership claimed. <a href="mailto:sophie@carolan.be">Credits or removal requests</a>.</p>
      <EmbedSize /></div></body>
    </html>
  );
}
