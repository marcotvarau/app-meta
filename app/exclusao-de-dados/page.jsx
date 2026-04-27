export const metadata = {
  title: "Exclusão de Dados",
  description:
    "Como solicitar a exclusão dos seus dados pessoais na aplicação Dash VS e contato para suporte.",
};

export default function ExclusaoDeDadosPage() {
  return (
    <article className="prose">
      <h1>Instruções para Exclusão de Dados</h1>
      <p className="meta">Última atualização: 27 de abril de 2026</p>

      <p>
        A Dash VS permite que o usuário solicite a exclusão dos dados pessoais
        associados à sua conta.
      </p>
      <p>
        Se você utilizou o login com Facebook ou qualquer outro método de
        autenticação, poderá solicitar a remoção dos seus dados seguindo as
        instruções abaixo.
      </p>

      <h2>1. Como solicitar a exclusão</h2>
      <p>Para solicitar a exclusão dos seus dados, envie um email para:</p>
      <p>
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>
      <p>Use o seguinte assunto no email:</p>
      <p>
        <strong>Excluir meus dados</strong>
      </p>
      <p>No corpo do email, informe:</p>
      <ul>
        <li>Seu nome;</li>
        <li>Email usado na aplicação;</li>
        <li>Método de login utilizado, como Facebook Login;</li>
        <li>Uma mensagem informando que deseja excluir seus dados.</li>
      </ul>
      <p>Exemplo de mensagem:</p>
      <p>
        Olá, quero solicitar a exclusão dos meus dados pessoais associados à
        minha conta na Dash VS. O email usado na aplicação é
        meuemail@exemplo.com.
      </p>

      <h2>2. O que será excluído</h2>
      <p>
        Após a solicitação, poderemos excluir ou anonimizar os dados associados
        à conta, incluindo:
      </p>
      <ul>
        <li>Nome;</li>
        <li>Email;</li>
        <li>Foto de perfil;</li>
        <li>Identificador da conta do Facebook;</li>
        <li>Dados básicos relacionados ao uso da conta.</li>
      </ul>

      <h2>3. Prazo para processamento</h2>
      <p>
        A solicitação será analisada e processada em prazo razoável, salvo
        quando houver necessidade de manter determinadas informações para
        cumprimento de obrigações legais, prevenção a fraudes, segurança ou
        defesa de direitos.
      </p>

      <h2>4. Remoção do acesso pelo Facebook</h2>
      <p>
        O usuário também pode remover o acesso da Dash VS diretamente na conta
        do Facebook:
      </p>
      <ol>
        <li>Acesse sua conta do Facebook;</li>
        <li>Vá em Configurações e privacidade;</li>
        <li>Acesse Configurações;</li>
        <li>Entre em Apps e sites;</li>
        <li>Localize a Dash VS;</li>
        <li>Remova o acesso do aplicativo.</li>
      </ol>
      <p>
        Essa ação remove a autorização de acesso, mas para solicitar a
        exclusão completa dos dados armazenados pela Dash VS, envie o email
        conforme as instruções acima.
      </p>

      <h2>5. Contato</h2>
      <p>Para dúvidas sobre exclusão de dados, entre em contato:</p>
      <p>
        Dash VS
        <br />
        Email:{" "}
        <a href="mailto:marco.maciel@rnagroup.com.br">marco.maciel@rnagroup.com.br</a>
      </p>
    </article>
  );
}
