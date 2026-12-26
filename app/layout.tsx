import type { Metadata } from "next";
import "./globals.css";
import { Flame } from "lucide-react";

export const metadata: Metadata = {
  title: "Air Fryer Passion | Recettes, conseils et livres",
  description: "Des idées Air Fryer, des repères de cuisson sourcés et des livres pour cuisiner simplement chaque jour.",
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
    <html lang="fr">
      <body>
        <header className="site-header">
          <div className="shell header-inner">
            <a className="brand" href="/" aria-label="Air Fryer Passion, accueil">
              <span className="brand-mark"><Flame size={25} strokeWidth={2.2} /></span>
              <span className="brand-type">AIR FRYER <strong>PASSION</strong></span>
            </a>
            <nav aria-label="Navigation principale" className="header-nav">
              <a href="/#recettes">Recettes</a>
              <a href="/#animation">Animation</a>
              <a href="/#outils">Outils</a>
              <a href="/#livres">Nos livres</a>
              <a href="/#newsletter">Newsletter</a>
            </nav>
            <a className="header-action" href="/#recettes">Trouver une recette</a>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="shell footer-inner">
            <div><span className="footer-logo">AIR FRYER PASSION</span><p>Le plaisir de cuisiner, avec des repères clairs.</p></div>
            <p>Les temps sont indicatifs. Contrôlez la cuisson des aliments sensibles avec un thermomètre.</p>
            <div className="footer-links"><a href="/#methode">Nos repères de cuisson</a><a href="/confidentialite">Confidentialité</a><a href="mailto:montbrunelise@gmail.com">Contact</a></div>
          </div>
        </footer>
      </body>
    </html>
  );
}
