import Link from "next/link";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://dados.versianiswim.com.br"),
  title: {
    default: "Dash VS",
    template: "%s | Dash VS",
  },
  description: "Documentos legais e informações da aplicação Dash VS.",
  openGraph: {
    siteName: "Dash VS",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="app-shell">
          <main className="app-main">{children}</main>
          <footer className="site-footer">
            <div className="site-footer__inner">
              <p>Dash VS © 2026</p>
              <nav className="site-footer__links" aria-label="Documentos legais">
                <Link href="/politica-de-privacidade">Política de Privacidade</Link>
                <Link href="/termos">Termos de Serviço</Link>
                <Link href="/exclusao-de-dados">Exclusão de Dados</Link>
              </nav>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
