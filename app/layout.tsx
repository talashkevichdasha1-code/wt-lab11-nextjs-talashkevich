
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "TECHSTORE — Магазин электроники",
  description:
    "Современный магазин техники и электроники. Устройства для работы, учёбы и отдыха.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <header className="site-header">
          <div className="header-inner">
            <Link href="/" className="logo">
              TECH<span>STORE.</span>
            </Link>

            <nav className="nav">
              <Link href="/">Главная</Link>
              <Link href="/products">Каталог</Link>
              <Link href="/about">О магазине</Link>
            </nav>

            <Link href="/products" className="header-button">
              Каталог товаров →
            </Link>
          </div>
        </header>

        {children}

        <footer className="site-footer">
          <p>© 2026 TECHSTORE. Все права защищены.</p>
          <p>Современные технологии для вашей жизни.</p>
        </footer>
      </body>
    </html>
  );
}
