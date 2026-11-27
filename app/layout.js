import Link from "next/link";
import Providers from "./providers";
import "./globals.css";

export const metadata = {
  title: "Questões Práticas Next.js",
  description: "Parte II: questões práticas de programação web com Next.js App Router",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>
          <header className="cabecalho">
            <nav aria-label="Navegação principal">
              <Link href="/" className="marca">
                Questões Práticas
              </Link>
            </nav>
          </header>
          <main className="container">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
