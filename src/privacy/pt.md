<!-- TODO: machine translation, not yet reviewed by a native speaker. -->

# Política de privacidade

Data de vigência: 24 de dezembro de 2026. Esta tradução é apenas informativa; em caso de divergência, prevalece a versão em inglês.

Esta política abrange o site lollipopkit.com e os aplicativos publicados pela lollipopkit. Quando um aplicativo tiver sua própria política listada em [Políticas de privacidade dos aplicativos](#app-privacy-policies), ela prevalece para esse aplicativo.

## Este site

- O lollipopkit.com não define cookies próprios e não contém análises, publicidade ou rastreamento.
- O idioma escolhido é salvo no armazenamento local do seu navegador e nunca é enviado a nenhum lugar.
- O site é hospedado em Cloudflare Workers e D1. A Cloudflare processa dados da solicitação, como endereço IP e agente do navegador, para entregar e proteger o site (incluindo a verificação Turnstile em `/sponsor`), conforme a [política de privacidade da Cloudflare](https://www.cloudflare.com/privacypolicy/).
- Ao patrocinar via Stripe em `/sponsor`, os dados de pagamento são processados pela [Stripe](https://stripe.com/privacy). A lollipopkit armazena apenas o valor, a moeda, a data/hora, o nome de exibição opcional informado voluntariamente (ou `Anonymous` se vazio) e um comentário opcional para exibição na lista pública de patrocinadores.

## Dados de usuário do Google

Os seguintes aplicativos lollipopkit acessam dados de usuário do Google por meio das APIs do Google:

- **MFuse** (macOS) solicita `https://www.googleapis.com/auth/drive` para montar o Google Drive no Finder e lê o nome e o e-mail da sua conta Google para identificar a conexão. Todos esses dados são processados apenas no seu Mac e nunca são enviados à lollipopkit ou a terceiros; o MFuse não cria dados agregados nem anonimizados a partir deles. As solicitações usam HTTPS, os tokens OAuth ficam nas Chaves do macOS e os arquivos em cache permanecem no contêiner App Group local até você remover a conexão. Excluir um arquivo na pasta montada o remove permanentemente do Google Drive. Detalhes: [política de privacidade do MFuse](https://mfuse.lollipopkit.com/privacy.html).

Para cada aplicativo acima, a lollipopkit:

- usa os dados de usuário do Google apenas para fornecer os recursos solicitados;
- não transfere esses dados à lollipopkit nem a terceiros;
- não os utiliza para publicidade nem os vende;
- não permite leitura humana desses dados;
- não os utiliza para desenvolver, melhorar ou treinar modelos generalizados ou não personalizados de IA ou aprendizado de máquina.

O uso e a transferência de informações recebidas das APIs do Google por esses aplicativos cumprem a [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), incluindo os requisitos de Uso Limitado. Nenhum outro aplicativo da lollipopkit acessa dados de usuário do Google; qualquer aplicativo futuro será listado aqui antes de solicitar acesso.

Você pode revogar o acesso a qualquer momento em [myaccount.google.com/connections](https://myaccount.google.com/connections).

<h2 id="app-privacy-policies">Políticas de privacidade dos aplicativos</h2>

- [MFuse](https://mfuse.lollipopkit.com/privacy.html)

## Alterações

As alterações nesta política são publicadas nesta página com uma data de vigência atualizada.

## Contato

O `lollipopkit.com` é operado por **LOLLIPOPKIT LLC**. Para dúvidas de privacidade ou para solicitar a edição ou exclusão do seu nome exibido ou comentário em `/sponsor` (ou qualquer outra solicitação de direitos sobre dados), envie um e-mail para [support@lollipopkit.com](mailto:support@lollipopkit.com) ou abra uma issue em [github.com/lollipopkit](https://github.com/lollipopkit).
