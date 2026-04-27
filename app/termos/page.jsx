import Link from "next/link";

export const metadata = {
  title: "Termos de Serviço",
  description:
    "Termos de serviço da aplicação Dash VS: condições de uso, responsabilidades do usuário e contato.",
};

export default function TermosPage() {
  return (
    <article className="prose">
      <h1>Termos de Serviço</h1>
      <p className="meta">Última atualização: 27 de abril de 2026</p>

      <p>Estes Termos de Serviço regulam o uso da aplicação Dash VS.</p>
      <p>
        Ao acessar ou utilizar a Dash VS, o usuário declara que leu, compreendeu
        e concorda com estes termos.
      </p>

      <h2>1. Sobre a aplicação</h2>
      <p>
        A Dash VS é uma aplicação criada para oferecer recursos digitais
        relacionados à experiência do usuário dentro da plataforma.
      </p>
      <p>
        As funcionalidades podem ser alteradas, removidas ou atualizadas a
        qualquer momento, conforme necessidade técnica, comercial ou
        operacional.
      </p>

      <h2>2. Cadastro e acesso</h2>
      <p>
        Para utilizar determinadas funcionalidades, o usuário poderá precisar
        realizar login, inclusive por meio de serviços externos, como o
        Facebook.
      </p>
      <p>
        O usuário é responsável por manter suas informações corretas e
        atualizadas.
      </p>
      <p>
        A Dash VS não solicita nem armazena a senha da conta do Facebook do
        usuário.
      </p>

      <h2>3. Uso permitido</h2>
      <p>
        O usuário concorda em utilizar a aplicação apenas para fins legais e de
        acordo com estes termos.
      </p>
      <p>O usuário não deve:</p>
      <ul>
        <li>Usar a aplicação para atividades ilegais;</li>
        <li>Tentar acessar áreas restritas sem autorização;</li>
        <li>Interferir no funcionamento da aplicação;</li>
        <li>Enviar informações falsas ou enganosas;</li>
        <li>
          Utilizar a aplicação de forma que prejudique outros usuários ou
          terceiros.
        </li>
      </ul>

      <h2>4. Conta do usuário</h2>
      <p>
        O usuário é responsável pelas atividades realizadas em sua conta.
      </p>
      <p>
        Caso identifique qualquer uso não autorizado, o usuário deve entrar em
        contato pelo email:
      </p>
      <p>
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>

      <h2>5. Privacidade</h2>
      <p>
        O uso de dados pessoais é regulado pela nossa Política de Privacidade,
        disponível em:
      </p>
      <p>
        <Link href="/politica-de-privacidade">
          https://dados.versianiswim.com.br/politica-de-privacidade
        </Link>
      </p>

      <h2>6. Exclusão de dados</h2>
      <p>
        O usuário pode solicitar a exclusão dos seus dados seguindo as
        instruções disponíveis em:
      </p>
      <p>
        <Link href="/exclusao-de-dados">
          https://dados.versianiswim.com.br/exclusao-de-dados
        </Link>
      </p>

      <h2>7. Disponibilidade da aplicação</h2>
      <p>
        A Dash VS busca manter a aplicação disponível e funcionando
        corretamente, mas não garante disponibilidade contínua, ininterrupta ou
        livre de erros.
      </p>
      <p>
        A aplicação pode passar por manutenções, atualizações ou interrupções
        temporárias.
      </p>

      <h2>8. Limitação de responsabilidade</h2>
      <p>
        A Dash VS não será responsável por danos indiretos, incidentais ou
        consequenciais decorrentes do uso ou da impossibilidade de uso da
        aplicação.
      </p>
      <p>
        O usuário utiliza a aplicação por sua própria conta e responsabilidade.
      </p>

      <h2>9. Serviços de terceiros</h2>
      <p>
        A aplicação pode utilizar serviços de terceiros, como Facebook Login,
        hospedagem, ferramentas de autenticação ou infraestrutura.
      </p>
      <p>
        O uso desses serviços também pode estar sujeito aos termos e políticas
        desses terceiros.
      </p>

      <h2>10. Alterações nos termos</h2>
      <p>
        A Dash VS pode atualizar estes Termos de Serviço periodicamente.
      </p>
      <p>
        A versão mais recente estará sempre disponível nesta página, com a data
        de atualização.
      </p>

      <h2>11. Contato</h2>
      <p>Em caso de dúvidas sobre estes Termos de Serviço, entre em contato:</p>
      <p>
        Dash VS
        <br />
        Email:{" "}
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>
    </article>
  );
}
