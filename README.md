<h1><img src=".github/assets/cover.svg" alt="Astro Starter" width="100%"></h1>

Starter Astro com Sveltia CMS, Tailwind e deploy no Cloudflare Workers. Posts, política de privacidade (LGPD), consentimento de cookies, WhatsApp e formulário de contato.

> [!IMPORTANT]
> Antes de publicar, adapte domínio, identidade e metadados, imagens, telefone do WhatsApp, repositório do CMS e configurações de deploy ao projeto. Revise os conteúdos de exemplo e a política de privacidade; não mantenha os valores demonstrativos em produção sem revisão. Para organização, recomenda-se também personalizar o nome no `package.json`. Veja [Adaptar o starter](#adaptar-o-starter).

O conteúdo dos posts fica em Markdown no repositório. As edições feitas no CMS geram commits; a cada push, o Workers Builds da Cloudflare executa o build e publica o site, após a configuração do deploy.

## Sumário

- [Adaptar o starter](#adaptar-o-starter)
- [Recursos](#recursos)
- [Início rápido](#início-rápido)
- [Configuração do site](#configuração-do-site)
- [Acesso ao CMS](#acesso-ao-cms)
- [Conteúdo dos posts](#conteúdo-dos-posts)
- [Integrações](#integrações)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Deploy](#deploy)

## Adaptar o starter

Este repositório é um ponto de partida. Ao criar um projeto a partir dele, adapte o CMS ao conteúdo da demanda e substitua os placeholders antes de publicar.

### Adapte as coleções do CMS

As coleções **Posts**, **Tags** e **Autores** são exemplos de conteúdo editável. Ajuste-as ao que o site precisa:

- **Mantenha e ajuste** as coleções que fazem sentido, renomeando rótulos e adicionando ou removendo campos conforme o conteúdo real.
- **Crie** coleções ou singletons para o conteúdo específico da demanda, como serviços, projetos ou depoimentos.
- **Remova** as coleções que o site não usa.

Cada coleção tem partes em vários arquivos. Ao criar, alterar ou remover uma coleção, mantenha todas elas em sincronia:

| Parte                 | Onde está                                                                |
| --------------------- | ------------------------------------------------------------------------ |
| Configuração do CMS   | Entrada em `collections` ou `singletons` no `public/admin/config.yml`.   |
| Schema                | Coleção em `src/content.config.ts`.                                      |
| Conteúdo              | Arquivos em `src/content/`.                                              |
| Páginas e componentes | Rotas em `src/pages/` e componentes em `src/components/`, como `posts/`. |
| Mídia                 | `media_folder` da coleção e sua pasta em `src/assets/images/`.           |
| Navegação             | Links no `Header.astro` e no `Footer.astro`.                             |
| Documentação          | Seções deste README.                                                     |

Os campos de imagem do CMS gravam caminhos com o alias `@/`, como `@/assets/images/foto.png`. No schema, use `image()` nesses campos para o Astro resolver e otimizar a imagem; lido como texto e usado direto em `<img src>`, o caminho não funciona.

Os singletons **WhatsApp** e **Política de Privacidade** e a coleção **Scripts** fazem parte da base do starter e permanecem no projeto. Configure-os pelo CMS.

O [formulário de contato](#formulário-de-contato) é opcional: se o projeto não usar, remova-o por completo.

Depois de adaptar, rode `npm run check` e `npm run build`.

### Adapte as páginas e o visual

A home, o visual e as páginas do starter são exemplos. Refaça-os conforme a identidade e o conteúdo do projeto:

- **Home:** refaça [`index.astro`](src/pages/index.astro); a estrutura atual só apresenta o starter.
- **Visual:** troque cores e fontes no `@theme` de [`global.css`](src/styles/global.css) e adapte header, footer, botões e cards.
- **Posts:** adapte a listagem, as tags e a página do post ao novo visual, ou remova-as junto com a coleção.
- **404 e obrigado:** mantenha as páginas e ajuste textos e visual. A de obrigado sai junto com o formulário.
- **Novas páginas:** crie as que o projeto precisar, com `Layout` e `Container`.

### Substitua os placeholders

| Arquivo                                                | O que trocar                                               |
| ------------------------------------------------------ | ---------------------------------------------------------- |
| `package.json`                                         | `name`.                                                    |
| `wrangler.jsonc`                                       | `name`, `CONTACT_FROM`, `CONTACT_TO` e `namespace_id`.     |
| `src/consts.ts`                                        | `SITE_TITLE`, `SITE_DESCRIPTION` e `SITE_IMAGE`.           |
| `src/pages/index.astro`                                | O conteúdo da home, que apresenta o starter.               |
| `src/pages/posts/index.astro`                          | A descrição da listagem, se a coleção Posts for mantida.   |
| `public/admin/config.yml`                              | `repo`, `branch` e `app_title`.                            |
| `whatsapp.json`                                        | Telefone, mensagem e tooltip.                              |
| `authors.json`, `post-de-exemplo.md` e `scripts.json`  | O autor, o post e o script de exemplo.                     |
| `favicon.png`, `og-image.png` e `post-placeholder.png` | As imagens.                                                |
| `privacy-policy.json`                                  | Os dados do controlador, preenchidos pelo CMS.             |
| `README.md`                                            | Reescreva para o projeto; este texto documenta o starter.  |
| `.github/assets/cover.svg`                             | A capa do README; troque ou remova.                        |

O domínio não é um placeholder: defina-o na variável `SITE_URL`, como descrito em [Identidade e domínio](#identidade-e-domínio).

Para conferir, busque no projeto por `seu-dominio`, `astro-starter`, `Astro Starter` e `exemplo`.

## Recursos

- Home editada em Astro e dados da política de privacidade configuráveis pelo CMS.
- Posts com Content Collections, validação de campos, ordenação por data e páginas por tag.
- Painel em `/admin/`, com autenticação por token do GitHub e edição de posts.
- Componentes independentes de WhatsApp, preferências de cookies e controle de carregamento de scripts.
- Formulário de contato com limite de envios, e-mail pela Cloudflare, Turnstile opcional e página de agradecimento.
- Página 404 própria, no visual do site.
- Metadados de SEO, Open Graph, cartão do Twitter/X e JSON-LD para artigos.
- Fontes servidas pelo próprio site, ícones SVG e otimização das imagens de capa e do corpo dos posts.
- Sitemap, `robots.txt`, `llms.txt` e versões Markdown gerados no build.
- Publicação no Cloudflare Workers, automática a cada push pelo Workers Builds.

## Início rápido

**Requisito:** Node.js 22.23.4 ou superior.

Após criar seu repositório a partir deste starter (no GitHub, pelo botão **Use this template**) e cloná-lo, crie um arquivo `.env` na raiz com a URL pública do site:

```bash
SITE_URL=https://seu-dominio.com.br
```

Depois, instale as dependências e inicie o servidor:

```bash
npm install
npm run dev
```

Acesse o site em `http://localhost:4321` e o painel em `http://localhost:4321/admin/`.

| Comando           | Função                                                       |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Inicia o servidor de desenvolvimento.                        |
| `npm run check`   | Verifica os arquivos Astro e os tipos.                       |
| `npm run build`   | Gera o site em `dist/`, com as páginas em `dist/client/`.    |
| `npm run preview` | Serve o último build no runtime local da Cloudflare.         |
| `npm run deploy`  | Gera o build e publica pelo Wrangler. Veja [Deploy](#deploy). |

O TypeScript está mantido na série 6 para compatibilidade com a versão de `@astrojs/check` usada no projeto. O ambiente de build precisa instalar também as `devDependencies`.

## Configuração do site

### Identidade e domínio

| Arquivo                                                            | O que configurar                                                                       |
| ------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| [`src/consts.ts`](src/consts.ts)                                   | `SITE_TITLE`, `SITE_DESCRIPTION` e `SITE_IMAGE`.                                       |
| Variável `SITE_URL`                                                | URL pública usada em canonical, `robots.txt`, sitemap e `llms.txt`.                    |
| [`public/favicon.png`](public/favicon.png)                         | Ícone do site e logo usada pelo CMS.                                                   |
| [`src/assets/images/og-image.png`](src/assets/images/og-image.png) | Imagem padrão de compartilhamento.                                                     |

O [`astro.config.mjs`](astro.config.mjs) lê `SITE_URL` do `.env` local ou das variáveis do ambiente de build, como as do Workers Builds. Não há valor padrão: sem a variável, `dev`, `check` e `build` falham com uma mensagem indicando onde defini-la.

### Repositório do CMS

Edite [`public/admin/config.yml`](public/admin/config.yml):

```yaml
backend:
  name: github
  auth_methods: [token]
  repo: "usuario-ou-org/nome-do-repositorio"
  branch: "main"
```

`repo` deve apontar para o repositório do site, e `branch` para a branch que recebe as edições.

Nesse mesmo arquivo, `app_title` define o título do painel e `logo` define sua imagem. Essas opções são públicas e não devem conter credenciais.

### Política de privacidade

No CMS, abra o singleton **Política de Privacidade** para editar os dados do controlador, o contato, o provedor de hospedagem (opcional) e a data de revisão. A configuração é salva em [`src/content/privacy-policy.json`](src/content/privacy-policy.json). A página e seus links são gerados quando o nome do controlador, o contato e a data de revisão estiverem preenchidos. O e-mail de privacidade é validado no CMS e no build, porque vira o link de contato da página. O título, a descrição para SEO e o texto das seções gerais ficam em [`src/pages/[privacyPage].astro`](src/pages/%5BprivacyPage%5D.astro).

Em **Formulários**, cadastre um item por tipo de tratamento. Cada item exige nome, dados coletados, finalidade, base legal, destinatários e retenção. Formulários que seguem as mesmas regras podem compartilhar um item. A lista começa vazia e, nesse caso, a seção fica oculta na política. Em **Serviços de rastreamento**, declare os serviços usados no site. A lista controla apenas o que aparece na política. Os scripts são gerenciados separadamente em [Integrações](#integrações).

## Acesso ao CMS

Esta configuração usa um **fine-grained personal access token** do GitHub. Não exige OAuth App ou backend de autenticação próprio.

1. No GitHub, acesse **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
2. Crie um token para o usuário ou organização responsável pelo repositório.
3. Em **Repository access**, selecione apenas o repositório do site.
4. Conceda **Contents: Read and write** e **Metadata: Read**.
5. Defina uma expiração adequada e copie o token ao criá-lo.
6. Abra `/admin/`, escolha o acesso por token e cole a credencial.

> [!IMPORTANT]
> O token fica salvo no navegador utilizado para acessar o painel. Trate-o como senha e não o adicione ao código ou ao arquivo de configuração do CMS.

As edições são gravadas no GitHub. Para refletirem no site publicado, a branch configurada deve acionar um deploy funcional.

Os templates de commit do CMS usam Conventional Commits com o prefixo `chore(cms):`, por exemplo, `chore(cms): atualiza src/content/whatsapp.json`. Personalize as mensagens em `backend.commit_messages` no `public/admin/config.yml`.

## Conteúdo dos posts

### Campos dos posts

Os posts ficam em [`src/content/posts/`](src/content/posts/). Exemplo de frontmatter:

```yaml
---
title: "Título do post"
description: "Resumo usado no SEO e nas listagens."
status: "Publicado"
pubDate: "2026-01-01T00:00:00.000-03:00"
updatedDate: "2026-01-02T00:00:00.000-03:00"
coverImage: "@/assets/images/posts/capa.png"
author: "Autor de exemplo"
tags:
  - Astro
  - CMS
---
```

| Campo                   | Regra                                                                    |
| ----------------------- | ------------------------------------------------------------------------ |
| `title` e `description` | Obrigatórios, sem valores vazios ou apenas espaços; até 100 e 160 caracteres, respectivamente. |
| `pubDate`               | Data obrigatória, preenchida pelo CMS na criação.                        |
| `status`                | `Publicado` ou `Rascunho`; assume `Publicado` se ausente, vazio ou nulo. |
| `updatedDate`           | Opcional e manual; não recebe atualização automática.                    |
| `coverImage`            | Opcional.                                                                |
| `author`                | Opcional; precisa estar cadastrado em `authors.json`.                    |
| `tags`                  | Lista opcional, vazia quando não informada; cada tag precisa estar cadastrada em `tags.json`. |

O schema em [`src/content.config.ts`](src/content.config.ts) valida os dados. Rascunhos ficam fora das páginas públicas e das listagens.

### Coleções do CMS

Posts, Tags e Autores têm ícones próprios no painel. A coleção Posts configura colunas de título, status, publicação, atualização, autor e tags, ordenação inicial pela publicação mais recente e filtros para publicados e rascunhos. A [tabela é o padrão do Sveltia em telas grandes](https://sveltiacms.app/en/docs/collections/entries/views); se o navegador já guardou outra visualização, selecione a tabela na barra de ferramentas.

As colunas de publicação e atualização usam a [transformação nativa de datas](https://sveltiacms.app/en/docs/string-transformations#date) para mostrar `DD/MM/AA HH:mm` (por exemplo, `31/12/25 15:30`), no fuso local do navegador. Os valores no Markdown continuam em ISO. Para trocar a ordenação por data, use o menu de ordenação do painel; colunas com transformação não oferecem ordenação pelo clique no cabeçalho.

A [edição em lote](https://sveltiacms.app/en/docs/collections/entries/operations#bulk-editing-entries) está habilitada nas três coleções. Em Posts, permite alterar apenas título, status e autor; tags ficam no editor individual porque o Sveltia não permite editar campos com `multiple: true` em lote. Em Tags e Autores, permite editar os nomes. O botão de edição em lote aparece em telas grandes.

Tags e Autores são [single-file collections](https://sveltiacms.app/en/docs/collections/entries/single-file), salvas em [`src/content/tags.json`](src/content/tags.json) e [`src/content/authors.json`](src/content/authors.json). Cada arquivo contém um array de objetos com o campo `name`; cada tag ou autor aparece como uma entrada individual no painel, com criação, edição e exclusão próprias. Cadastre os nomes nessas coleções para selecioná-los nos [campos de relação](https://sveltiacms.app/en/docs/fields/relation) do Post: um autor opcional e múltiplas tags opcionais. Os valores continuam sendo nomes no frontmatter. No Astro, as duas também são coleções, e os campos do post usam `reference()`: se um post citar um autor ou uma tag fora do cadastro, o build falha indicando o post e o valor. Ao renomear ou remover um nome cadastrado, revise os posts que o utilizam.

Os limites editoriais de título (100 caracteres) e descrição (160) habilitam os contadores nativos e também são validados pelo Astro. Os demais campos não têm limites de caracteres artificiais.

### URLs e imagens

O CMS gera o nome do arquivo a partir do título na criação e permite ajustar o slug antes do primeiro salvamento. O Astro usa `post.id` na URL `/posts/<slug>/`: alterar o título preserva o endereço; renomear o arquivo altera a URL. As tags usam slugs gerados por `slugify` e têm arquivos em `/posts/tags/<tag>/`.

As imagens enviadas nos posts, de capa ou do corpo, são salvas em `src/assets/images/posts/`. A biblioteca geral de mídia do CMS aponta para `src/assets/images/`. O CMS grava os caminhos com o alias `@/` do `tsconfig.json`, por exemplo `@/assets/images/posts/capa.png`, que o Astro resolve na capa e no corpo, otimizando as imagens. Na capa, caminhos antigos com `/src/assets/` são convertidos pelo schema; no corpo, use `@/`. Imagens escritas em HTML (`<img>`) dentro do Markdown não são processadas; por isso, o campo do corpo usa `captioned_images: false`, já que, com legenda, o Sveltia grava a imagem em HTML. As imagens do corpo recebem `srcset` pelas opções `image.layout` e `image.breakpoints` do `astro.config.mjs`: versões de 640, 1024 e 1536 px, além do tamanho original, que o Astro sempre inclui. Como o Markdown não define `sizes` por imagem, telas grandes ainda podem carregar a versão original.

O campo de capa usa [`choose_url: false`](https://sveltiacms.app/en/docs/fields/file), removendo a opção de escolher uma imagem por URL. Essa opção se aplica ao campo de imagem; o editor Markdown continua permitindo escrever URLs diretamente no conteúdo e não possui uma opção documentada equivalente para impedir isso.

## Integrações

As bibliotecas e integrações de build são configuradas em [`astro.config.mjs`](astro.config.mjs). Os componentes abaixo são incluídos pelo [`Layout.astro`](src/layouts/Layout.astro); WhatsApp e scripts também podem ser configurados pelo CMS.

### Preferências de cookies

[`CookieBanner.astro`](src/components/CookieBanner.astro) exibe um painel flutuante com ações de aceitar e recusar. Após a escolha, um botão permite reabrir as preferências. O layout inclui o banner sempre que a página da política de privacidade é gerada, mesmo sem scripts ativos, e passa o endereço dela pela prop `policyUrl`.

O componente salva `accepted` ou `rejected` em `localStorage.cookieConsent` e emite `cookie-consent-change`, com o valor em `detail.consent`. O bloqueio dos rastreadores é feito por `ConsentScripts.astro`. O banner usa CSS próprio e SVG inline, sem depender de Tailwind ou astro-icon.

### Scripts de rastreamento

Configure os rastreadores pela coleção de arquivo único **Scripts**, em [`src/content/scripts.json`](src/content/scripts.json). Cada entrada possui nome, ativação, posição (`head`, início ou fim do `body`) e código completo com tags `<script>`. Novas entradas vêm desativadas; arraste os itens para definir a ordem dentro de cada posição. A tabela mostra Nome, Ativo e Posição, também disponíveis na edição em lote.

O CMS valida os snippets antes de salvar, e o Astro repete a validação no build. São aceitos apenas scripts, comentários e espaços; remova trechos `<noscript>`, imagens e outros elementos. Essa validação verifica a estrutura HTML, não a sintaxe nem o funcionamento do JavaScript.

Com a política de privacidade publicada, [`ConsentScripts.astro`](src/components/ConsentScripts.astro) libera os scripts após o aceite, uma vez por página. Scripts clássicos seguem a ordem do bloco. Módulos inline são assíncronos. Ao retirar o consentimento, a página recarrega com os scripts bloqueados, sem apagar cookies existentes nem desfazer dados já enviados. Enquanto a política estiver incompleta, o layout passa `requireConsent={false}` e os scripts ativos são incluídos diretamente no HTML, mesmo que haja uma preferência salva.

No CMS, cole as tags sem `is:inline`. Ao inserir scripts diretamente nos blocos `ConsentScripts` do layout, use `is:inline` em cada tag; `enabled={false}` desativa o bloco.

### Botão flutuante de WhatsApp

[`WhatsAppButton.astro`](src/components/WhatsAppButton.astro) exibe um botão flutuante à direita, com SVG inline, CSS próprio e um pequeno script para controlar a apresentação inicial do tooltip. Não depende de Tailwind ou astro-icon. Para usá-lo em outra página ou layout:

```astro
---
import WhatsAppButton from "@/components/WhatsAppButton.astro";
---

<!-- Substitua pelo número real, incluindo DDI e DDD. -->
<WhatsAppButton
  phone="5511999999999"
  message="Olá! Gostaria de mais informações."
  tooltip="Fale conosco!"
  showOnLoad={true}
/>
```

Somente `phone` é obrigatório, com DDI e DDD. `message` preenche a mensagem inicial, e `tooltip` define o texto ao lado do botão; omitido ou vazio, ele não aparece. `showOnLoad` é `true` por padrão: exibe o tooltip por três segundos ao carregar. Use `false` para mostrá-lo apenas no hover ou foco.

No layout compartilhado, configure o botão pelo singleton **WhatsApp** no CMS, salvo em [`src/content/whatsapp.json`](src/content/whatsapp.json). A opção **Exibir botão** (`enabled`) oculta o botão em todo o site sem apagar os dados. O Astro valida o arquivo no build. Substitua o telefone de exemplo pelo número real de atendimento.

### Formulário de contato

A [home](src/pages/index.astro) exibe o componente [`ContactForm.astro`](src/components/ContactForm.astro) na seção `#contato`. Ele envia para a rota [`/api/contato`](src/pages/api/contato.ts), a única executada no Worker; o restante do site continua estático. Após um envio bem-sucedido, o visitante é levado para a página de agradecimento [`/obrigado/`](src/pages/obrigado.astro), marcada com `noindex`. O endereço fica em `contactSuccessPath`, no `contact.ts`, usado pelo formulário e pelo `exclude` de `llms()`; ao renomear a página, atualize a constante. O componente pode ser usado em qualquer página.

| Arquivo                                                  | Função                                                                 |
| -------------------------------------------------------- | ---------------------------------------------------------------------- |
| [`src/utils/contact.ts`](src/utils/contact.ts)           | Campos, limites, obrigatoriedade, máscara do telefone e altura mínima da mensagem, usados pela página, pela rota e pelo e-mail; também o endereço da página de agradecimento (`contactSuccessPath`) e a chave e a ação do Turnstile. |
| [`src/utils/contact-email.ts`](src/utils/contact-email.ts) | E-mail em HTML e texto, com as cores do tema e o nome de `SITE_TITLE`. |
| [`src/cloudflare-env.d.ts`](src/cloudflare-env.d.ts)     | Tipos dos bindings do Worker usados pela rota.                         |

A rota recusa envios de outras origens, corpos acima de 16 KB, campos inválidos e o campo oculto contra robôs. Depois, aplica o limite de 5 envios por minuto por IP, valida o token do Turnstile, incluindo domínio e ação, quando ele está ativo, e envia o e-mail com o endereço do visitante como resposta. Quando o visitante informa um telefone brasileiro, o e-mail inclui um botão para conversar pelo WhatsApp.

No formulário, o telefone recebe a máscara `(11) 91234-5678`, com até 11 dígitos e DDD de 11 a 99; números colados com `+55` perdem o DDI. A rota confere o mesmo formato. A mensagem começa com 4 linhas (`minRows`) e cresce com o texto, só com CSS (`field-sizing: content`); em navegadores sem suporte, o campo mantém as 4 linhas, rola e pode ser redimensionado na vertical.

Para ativar o formulário:

1. **Turnstile (opcional, recomendado):** no painel da Cloudflare, crie um widget gerenciado e autorize os domínios do site. Defina a chave pública como `PUBLIC_TURNSTILE_SITE_KEY` nas variáveis de build e a chave secreta como o segredo `TURNSTILE_SECRET_KEY` do Worker, pelo painel ou com `npx wrangler secret put TURNSTILE_SECRET_KEY`. A chave pública ativa o Turnstile na página e na rota. Sem ela, o formulário funciona só com o campo oculto contra robôs e o limite de envios, o que barra robôs simples, mas não spam insistente.
2. **E-mail:** configure o domínio remetente no serviço de e-mail da Cloudflare e, se a conta exigir, verifique o destinatário. Defina os endereços em `CONTACT_FROM` e `CONTACT_TO`, no [`wrangler.jsonc`](wrangler.jsonc).
3. **Limite de envios:** troque o `namespace_id` do `wrangler.jsonc` por um número que nenhum outro Worker da conta use.
4. **Privacidade:** cadastre o formulário em **Formulários**, no singleton **Política de Privacidade**.

Para testar localmente, rode `npm run build` e `npx wrangler dev`, com as [chaves de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/): a pública no `.env` e a secreta em um arquivo `.dev.vars`, ignorado pelo Git. Com chaves de teste, a rota dispensa a conferência de domínio e ação. O Wrangler não envia o e-mail: ele grava o conteúdo em `.wrangler/tmp/` e mostra o caminho no terminal.

Se o projeto não usar o formulário, remova:

- `ContactForm.astro`, `src/pages/api/`, `src/pages/obrigado.astro`, `src/utils/contact.ts`, `src/utils/contact-email.ts` e `src/cloudflare-env.d.ts`;
- a seção `#contato` e o card "Formulário de contato" da home;
- a linha `Disallow: /api/` de [`robots.txt.ts`](src/pages/robots.txt.ts);
- em [`[privacyPage].astro`](src/pages/%5BprivacyPage%5D.astro), o import de `turnstileSiteKey` e os parágrafos sobre o Turnstile, exibidos com `usesTurnstile`;
- o import de `contactSuccessPath` e seu uso na opção `exclude` de `llms()`, no `astro.config.mjs`;
- `vars`, `send_email` e `ratelimits` do `wrangler.jsonc`;
- esta seção e as menções ao formulário neste README.

Sem a rota, o Wrangler publica só os arquivos estáticos.

### Estilos e fontes

O Tailwind CSS v4 usa `@tailwindcss/vite`. Os tokens ficam no `@theme` de [`src/styles/global.css`](src/styles/global.css), junto dos estilos globais e classes compartilhadas, como `button` e `heading-1`. A formatação dos posts fica em [`src/styles/post.css`](src/styles/post.css).

WhatsApp e cookies usam os tokens com fallbacks próprios para continuarem independentes. Botões escuros mantêm a borda escura, inclusive no hover.

As fontes usam a API nativa do Astro com `fontProviders.google()`. Os arquivos são obtidos durante a preparação do site, armazenados em cache e servidos pela própria hospedagem.

| Fonte                      | Uso             | Pesos              | Variável CSS            |
| -------------------------- | --------------- | ------------------ | ----------------------- |
| Atkinson Hyperlegible Next | Texto e títulos | 400, 500, 600, 700 | `--font-atkinson`       |
| JetBrains Mono             | Código          | 400 e 700          | `--font-jetbrains-mono` |

[`Layout.astro`](src/layouts/Layout.astro) inclui os componentes `<Font />` de `astro:assets`, com preload apenas da Atkinson. Ela é uma fonte variável: um único arquivo cobre os quatro pesos. O bloco `@theme inline` do CSS associa as variáveis a `font-sans` e `font-mono`.

Para trocar uma fonte, ajuste sua família e pesos no config. Se renomear a variável, atualize também o `<Font />` e o CSS. A primeira execução sem cache precisa acessar o provedor.

### Ícones: astro-icon e Iconify

O `astro-icon` usa a coleção `@iconify-json/lucide` e renderiza SVG diretamente no HTML:

```astro
---
import { Icon } from "astro-icon/components";
---

<a class="button button-primary gap-2" href="/posts/">
  <Icon name="lucide:book-open" size={20} aria-hidden="true" />
  Ver posts
</a>
```

Para adicionar outra coleção, instale o pacote correspondente e use seu prefixo, sem outro registro no config:

```bash
npm install -D @iconify-json/simple-icons
```

```astro
<Icon name="simple-icons:github" size={20} aria-hidden="true" />
```

Algumas coleções disponíveis no Iconify:

| Coleção               | Pacote                       | Prefixo         | Uso comum                                              |
| --------------------- | ---------------------------- | --------------- | ------------------------------------------------------ |
| Lucide                | `@iconify-json/lucide`       | `lucide:`       | Ícones de interface em traço; já incluída no starter.  |
| Simple Icons          | `@iconify-json/simple-icons` | `simple-icons:` | Logos de marcas e serviços.                            |
| Phosphor              | `@iconify-json/ph`           | `ph:`           | Ícones de interface com diferentes pesos e estilos.    |
| Material Design Icons | `@iconify-json/mdi`          | `mdi:`          | Catálogo amplo de símbolos e ações.                    |
| Hugeicons             | `@iconify-json/hugeicons`    | `hugeicons:`    | Ícones de interface em traço.                          |

As coleções adicionais são apenas exemplos; instale somente as que precisar.

SVGs próprios podem ser colocados em `src/assets/icons/`, caminho definido em `iconDir`: `logo.svg` fica disponível como `<Icon name="logo" />`. Use `aria-hidden="true"` em ícones decorativos; ações sem texto visível precisam de um nome acessível, como `aria-label`.

### SEO: astro-seo-kit

[`Head.astro`](src/components/seo/Head.astro) adapta o `astro-seo-kit` aos padrões do site. O `Layout` encaminha as props e permite definir os metadados por página:

```astro
---
import Layout from "@/layouts/Layout.astro";
---

<Layout title="Sobre" description="Conheça nossa história e nosso trabalho.">
  <h1>Sobre</h1>
</Layout>
```

| Prop                   | Comportamento                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------- |
| `title`                | Acrescenta o nome do site ao título da página. Se omitida, usa `SITE_TITLE`.       |
| `description`          | Usa `SITE_DESCRIPTION` quando omitida.                                             |
| `image`                | Aceita caminho em texto ou imagem importada; usa `SITE_IMAGE` quando omitida.      |
| `imageAlt`             | Descrição da imagem; usa o título como alternativa.                                |
| `canonicalURL`         | Usa o caminho atual por padrão; `false` omite o canonical.                         |
| `noindex` e `nofollow` | Independentes, ambos `false` por padrão.                                           |
| `openGraphType`        | Aceita `website` ou `article`; a biblioteca infere o tipo quando recebe `article`. |
| `article`              | Datas, autor e tags; também habilita o JSON-LD `Article`.                      |
| `jsonLd`               | Dados estruturados adicionais.                                                     |

O componente gera descrição, canonical, Open Graph e cartão do Twitter/X. A página de post já fornece seus metadados de artigo.

### Sitemap, robots.txt e arquivos para agentes

| Recurso             | Implementação                                           | Saída                                                      |
| ------------------- | ------------------------------------------------------- | ---------------------------------------------------------- |
| Sitemap             | `@astrojs/sitemap`                                      | `/sitemap-index.xml` e mapas referenciados.                |
| Robots              | Endpoint em [`robots.txt.ts`](src/pages/robots.txt.ts)  | `/robots.txt`, com referência ao sitemap e sem `/api/`.     |
| Índice para agentes | `astro-llms-md`                                         | `/llms.txt`, `/llms-full.txt` e versões `.md` das páginas. |

O `llms.txt` agrupa os links pelo primeiro segmento da URL e aponta para os arquivos Markdown. Os títulos vêm dos headings, com fallback para `<title>`; as descrições vêm de `meta[name="description"]`. O conteúdo de `<main>` é convertido com a limpeza padrão da biblioteca. Use `data-llms-ignore` para omitir trechos específicos.

Sitemap e arquivos para agentes são gerados no build; confira-os com `npm run build` seguido de `npm run preview`. Um hook adiciona BOM UTF-8 aos dois arquivos `llms*.txt`, preservando os acentos quando o servidor não informa o charset.

> [!NOTE]
> O `/admin/`, a página 404 e qualquer página marcada com `noindex`, como `/obrigado/`, ficam automaticamente fora do sitemap. Nos arquivos para agentes (`llms.txt`), `/admin/`, 404 e `/obrigado/` também já estão excluídos; para omitir outras páginas deles, adicione-as na opção `exclude` de `llms()` em `astro.config.mjs`.

## Estrutura do projeto

```text
src/
├── assets/
│   ├── images/
│   │   ├── posts/      # Imagens dos posts enviadas pelo CMS
│   │   ├── og-image.png
│   │   └── post-placeholder.png
│   └── icons/         # SVGs próprios para astro-icon
├── components/        # Layout, posts, SEO, WhatsApp, consentimento e contato
├── content/
│   ├── posts/         # Posts em Markdown
│   ├── authors.json   # Autores
│   ├── tags.json      # Tags
│   ├── privacy-policy.json # Dados da política de privacidade
│   ├── scripts.json   # Scripts de rastreamento
│   └── whatsapp.json  # Configuração do WhatsApp
├── layouts/           # Estrutura compartilhada das páginas
├── pages/             # Home, admin, posts, privacidade, obrigado, 404 e robots.txt
│   └── api/contato.ts # Rota do formulário, executada no Worker
├── styles/            # Tailwind e estilos dos posts
├── utils/             # Conteúdo, formulário de contato e e-mail
├── cloudflare-env.d.ts # Tipos dos bindings do Worker
├── consts.ts          # Identidade e metadados padrão
└── content.config.ts  # Schema das coleções
public/
├── admin/config.yml   # Configuração do CMS
└── favicon.png
.github/assets/cover.svg # Capa do README
AGENTS.md              # Instruções para agentes
wrangler.jsonc         # Configuração do Worker na Cloudflare
```

## Deploy

O site é publicado no Cloudflare Workers pelo adapter `@astrojs/cloudflare`. As páginas são pré-renderizadas em `dist/client/` e servidas como arquivos estáticos; só a rota do [formulário de contato](#formulário-de-contato) executa no Worker. A configuração do Worker fica em [`wrangler.jsonc`](wrangler.jsonc); o `name` define o nome do Worker na conta.

### Publicação automática

Conecte o repositório ao Worker pelo [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/). Assim, cada push na branch configurada, incluindo os commits feitos pelo CMS, gera o build e publica o site.

1. No painel da Cloudflare, importe o repositório do GitHub como um Worker, ou conecte-o nas configurações de build de um Worker existente.
2. Use `npm run build` como comando de build e `npx wrangler deploy` como comando de deploy.
3. Em **Build variables and secrets**, defina `SITE_URL` com a URL pública do site e `PUBLIC_TURNSTILE_SITE_KEY` com a chave pública do Turnstile, se usar.
4. Adicione o domínio do site nas configurações de domínios e rotas do Worker.

### Publicação manual

Autentique o Wrangler com `npx wrangler login` e rode `npm run deploy`. O build usa o `SITE_URL` do `.env` local.

### Antes de publicar

Execute localmente:

```bash
npm run check
npm run build
npm run preview
```

Confirme o domínio, o repositório e a branch do CMS, as imagens padrão e o conteúdo da política de privacidade. Se o site usar o formulário de contato, confirme também as duas chaves do Turnstile, se usadas (`PUBLIC_TURNSTILE_SITE_KEY` nas variáveis de build e o segredo `TURNSTILE_SECRET_KEY` no Worker), os endereços de e-mail e o `namespace_id`.
