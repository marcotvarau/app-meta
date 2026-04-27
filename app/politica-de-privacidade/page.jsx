import Link from "next/link";

export const metadata = {
  title: "Política de Privacidade",
  description:
    "Política de privacidade da aplicação Dash VS: quais informações coletamos, como utilizamos, direitos do usuário e contato para privacidade.",
};

export default function PoliticaDePrivacidadePage() {
  return (
    <article className="prose">
      <h1>Política de Privacidade</h1>
      <p className="meta">Última atualização: 27 de abril de 2026</p>

      <p>
        A Dash VS respeita a sua privacidade e está comprometida em proteger os
        dados pessoais dos usuários que utilizam nossa aplicação.
      </p>
      <p>
        Esta Política de Privacidade explica quais informações podemos coletar,
        como utilizamos essas informações e quais são os direitos dos usuários
        em relação aos seus dados.
      </p>

      <h2>1. Informações que coletamos</h2>
      <p>
        Ao utilizar a Dash VS, podemos coletar as seguintes informações:
      </p>
      <ul>
        <li>Nome;</li>
        <li>Endereço de email;</li>
        <li>Foto de perfil, quando disponibilizada pela plataforma de login;</li>
        <li>
          Identificador da conta do Facebook, quando o login via Facebook for
          utilizado;
        </li>
        <li>
          Informações básicas necessárias para autenticação e uso da aplicação.
        </li>
      </ul>
      <p>
        Não coletamos senhas do Facebook ou de qualquer outra plataforma
        externa.
      </p>

      <h2>2. Como utilizamos as informações</h2>
      <p>As informações coletadas são utilizadas para:</p>
      <ul>
        <li>Permitir o login e a identificação do usuário na aplicação;</li>
        <li>Criar e gerenciar a conta do usuário;</li>
        <li>Melhorar a experiência dentro da aplicação;</li>
        <li>Prestar suporte quando solicitado;</li>
        <li>
          Cumprir obrigações legais ou regulatórias, quando necessário.
        </li>
      </ul>

      <h2>3. Compartilhamento de informações</h2>
      <p>
        A Dash VS não vende, aluga ou comercializa dados pessoais dos
        usuários.
      </p>
      <p>Podemos compartilhar informações apenas quando necessário para:</p>
      <ul>
        <li>Funcionamento técnico da aplicação;</li>
        <li>Cumprimento de obrigação legal;</li>
        <li>Proteção dos direitos da Dash VS e dos usuários;</li>
        <li>
          Uso de serviços essenciais de hospedagem, autenticação ou
          infraestrutura.
        </li>
      </ul>

      <h2>4. Armazenamento e segurança</h2>
      <p>
        Adotamos medidas técnicas e organizacionais razoáveis para proteger os
        dados dos usuários contra acesso não autorizado, alteração, divulgação
        ou destruição indevida.
      </p>
      <p>
        Apesar dos nossos esforços, nenhum sistema é completamente seguro. Por
        isso, recomendamos que o usuário também adote boas práticas de
        segurança.
      </p>

      <h2>5. Login com Facebook</h2>
      <p>
        Quando o usuário escolhe entrar na Dash VS utilizando o Facebook,
        podemos receber informações básicas autorizadas pelo próprio usuário,
        como nome, email, foto de perfil e identificador da conta.
      </p>
      <p>
        Esses dados são utilizados somente para autenticação e funcionamento da
        conta na aplicação.
      </p>

      <h2>6. Direitos do usuário</h2>
      <p>O usuário pode solicitar:</p>
      <ul>
        <li>Acesso aos seus dados pessoais;</li>
        <li>Correção de dados incorretos;</li>
        <li>Exclusão dos dados associados à sua conta;</li>
        <li>Informações sobre o uso dos seus dados;</li>
        <li>Revogação de consentimento, quando aplicável.</li>
      </ul>
      <p>Para exercer esses direitos, entre em contato pelo email:</p>
      <p>
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>

      <h2>7. Exclusão de dados</h2>
      <p>
        O usuário pode solicitar a exclusão dos seus dados a qualquer momento.
      </p>
      <p>As instruções estão disponíveis na página:</p>
      <p>
        <Link href="/exclusao-de-dados">
          https://dados.versianiswim.com.br/exclusao-de-dados
        </Link>
      </p>

      <h2>8. Alterações nesta política</h2>
      <p>
        Esta Política de Privacidade pode ser atualizada periodicamente. Quando
        houver alterações relevantes, a nova versão será publicada nesta página
        com a data de atualização.
      </p>

      <h2>9. Contato</h2>
      <p>
        Em caso de dúvidas sobre esta Política de Privacidade ou sobre o
        tratamento de dados pessoais, entre em contato:
      </p>
      <p>
        Dash VS
        <br />
        Email:{" "}
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>
    </article>
  );
}
