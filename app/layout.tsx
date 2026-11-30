
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "FITNESS CLUB",
  description:
    "Система управления фитнес-клубом: участники, тренеры, абонементы и тренировки.",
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
          <div className="site-container header-inner">
            <Link href="/" className="site-brand">
              <span className="brand-icon">FC</span>
              <span>FITNESS CLUB</span>
            </Link>

            <nav className="site-nav-links">
              <Link href="/">Главная</Link>
              <Link href="/about">О клубе</Link>
              <Link href="/products">Абонементы</Link>
            </nav>

            <span className="site-tagline">
              Тренируйся. Развивайся. Достигай.
            </span>
          </div>
        </header>

        <main>{children}</main>

        <footer className="site-footer">
          <div className="site-container footer-content">
            <span>© 2026 FITNESS CLUB</span>
            <span>СПОРТИВНЫЙ КЛУБ</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
