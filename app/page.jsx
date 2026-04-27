import Link from "next/link";

export const metadata = {
  title: "Documentos legais",
  description:
    "Página com os documentos legais da aplicação Dash VS: Política de Privacidade, Termos de Serviço e Exclusão de Dados.",
};

export default function HomePage() {
  return (
    <article className="prose home-hero">
      <h1>Documentos legais</h1>
      <p>
        Esta página reúne os documentos legais da aplicação Dash VS.
      </p>
      <ul className="link-list">
        <li>
          <Link href="/politica-de-privacidade">Política de Privacidade</Link>
        </li>
        <li>
          <Link href="/termos">Termos de Serviço</Link>
        </li>
        <li>
          <Link href="/exclusao-de-dados">Exclusão de Dados</Link>
        </li>
      </ul>
    </article>
  );
}
