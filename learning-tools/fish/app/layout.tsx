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
      <body>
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
<aside className="photo-credits" aria-label="Photo credits"><h2>Photo credits</h2><p>The reference and training photographs are not my own, and I do not claim authorship or copyright in them. All credit and copyright remain with their respective photographers and rights holders.</p><p>These images are presented as identification learning references. This notice does not grant permission to reuse them. For a credit correction or removal request, please <a href="mailto:sophie@carolan.be">contact Sophie</a>.</p></aside>
      </body>
    </html>
  );
}
