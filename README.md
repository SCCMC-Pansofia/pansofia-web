# Sebo Pansofia · S.C.C.M.C.

**Sistema de Cadastro e Catalogação de Mídias Culturais** — plataforma web de catalogação, busca e venda de livros, quadrinhos, vinis e CDs, desenvolvida para o **Sebo Pansofia** (centro de Santos/SP) no Projeto Integrador da **FATEC Santos – Rubens Lara** (ADS).

> 🚧 **Protótipo funcional (front-end apenas).** Não há back-end, banco de dados nem autenticação real. Todos os dados são fictícios.

## Links

| Recurso | Endereço |
| --- | --- |
| 🌐 Site publicado | https://sccmc-pansofia.github.io/pansofia-web/ |
| 📚 Wiki (documentação) | https://github.com/SCCMC-Pansofia/pansofia-web/wiki |
| 🗄️ Banco de dados (modelo conceitual) | [Wiki › Banco de Dados](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Banco-de-Dados) |
| 🎨 Protótipo no Figma | [Wireframe Pansofia](https://www.figma.com/site/hR2ychY2P7IqeQ2tr6U21q/Wireframe-Pansofia) |

## Navegando pelo protótipo

O site usa rotas por hash (`#/...`), então todas as telas podem ser abertas por link direto.

### Internet (clientes e público geral)

| Tela | Link |
| --- | --- |
| Início | [`#/`](https://sccmc-pansofia.github.io/pansofia-web/#/) |
| Catálogo | [`#/catalogo`](https://sccmc-pansofia.github.io/pansofia-web/#/catalogo) (por categoria: `#/catalogo/livros`, `hqs`, `vinis`, `cds`) |
| Produto | `#/produto/<id>` (ex.: [`#/produto/1`](https://sccmc-pansofia.github.io/pansofia-web/#/produto/1)) |
| Carrinho e checkout | [`#/carrinho`](https://sccmc-pansofia.github.io/pansofia-web/#/carrinho) · [`#/checkout`](https://sccmc-pansofia.github.io/pansofia-web/#/checkout) |
| Reservas | [`#/reservas`](https://sccmc-pansofia.github.io/pansofia-web/#/reservas) |
| Avaliações e recomendações | [`#/avaliacoes`](https://sccmc-pansofia.github.io/pansofia-web/#/avaliacoes) · [`#/recomendacoes`](https://sccmc-pansofia.github.io/pansofia-web/#/recomendacoes) |
| Login, cadastro e sobre | [`#/login`](https://sccmc-pansofia.github.io/pansofia-web/#/login) · [`#/cadastro`](https://sccmc-pansofia.github.io/pansofia-web/#/cadastro) · [`#/sobre`](https://sccmc-pansofia.github.io/pansofia-web/#/sobre) |

### Áreas restritas

A porta de entrada é a tela de [acesso restrito](https://sccmc-pansofia.github.io/pansofia-web/#/acesso) (no site, pelo link "Áreas restritas" do rodapé).

| Área | Para quem | Link | Páginas |
| --- | --- | --- | --- |
| **Intranet** | Proprietário e funcionários | [`#/intranet`](https://sccmc-pansofia.github.io/pansofia-web/#/intranet) | Visão geral, `/cadastrar`, `/estoque`, `/pedidos`, `/avaliacoes`, `/equipe`, `/permissoes`, `/configuracoes` |
| **Extranet** | Fornecedores e parceiros | [`#/extranet`](https://sccmc-pansofia.github.io/pansofia-web/#/extranet) | Visão geral, `/perfil`, `/propostas`, `/produtos-oferecidos`, `/negociacoes`, `/historico`, `/eventos`, `/chat` |

A divisão em três camadas está descrita na wiki: [Arquitetura: Internet, Intranet e Extranet](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Arquitetura-Internet-Intranet-Extranet).

## O que já funciona (e o que não)

| Funciona | É apenas demonstrativo |
| --- | --- |
| Navegação por todas as rotas | **Autenticação:** não existe. O formulário de acesso aceita qualquer dado e "Funcionário" e "Administrador" levam ao mesmo painel |
| Catálogo com busca e filtro por categoria | **Dados:** fictícios, em `src/data.js`; não há back-end nem banco |
| Carrinho e reservas (em memória; somem ao recarregar a página) | **Botões do painel** (salvar, editar, aprovar…): mostram o aviso "Ação demonstrativa" |
| Barra de acessibilidade: fonte maior/menor, alto contraste, modo escuro, destacar links, pausar animações | **Permissões:** as caixas não guardam estado |
| | **Libras:** apenas um botão ilustrativo |

## Tecnologias

- [Vite](https://vite.dev/) 5 com **JavaScript puro** (módulos ES, sem framework)
- HTML e CSS próprios (`src/style.css`)
- Roteamento por hash implementado em `src/main.js`
- Deploy no **GitHub Pages** via GitHub Actions
- Fontes do Google Fonts (DM Serif Display e Work Sans)

Mais detalhes na wiki, em [Front-End](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Front-End).

## Rodar localmente

Requer [Node.js](https://nodejs.org/) 20 ou superior.

```bash
git clone https://github.com/SCCMC-Pansofia/pansofia-web.git
cd pansofia-web
git checkout SCCMC_Pansofia.-Alpha
npm install
npm run dev
```

Abra o endereço mostrado no terminal. Como o `base` do Vite é `/pansofia-web/`, a URL local será algo como `http://localhost:5173/pansofia-web/`.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com recarga automática |
| `npm run build` | Gera a versão de produção na pasta `dist/` |
| `npm run preview` | Serve a pasta `dist/` localmente para conferir o build |

## Estrutura do projeto

```text
.
├── index.html               # Página base (carrega fontes e src/main.js)
├── vite.config.js           # base: '/pansofia-web/' (nome do repositório no Pages)
├── public/                  # Arquivos estáticos
│   └── img/                 # Capas, autores e categorias (extraídas dos protótipos)
├── src/
│   ├── main.js              # Tabela de rotas, renderização e acessibilidade
│   ├── layout.js            # Cabeçalho/rodapé da Internet e menu das áreas restritas
│   ├── components.js        # Componentes reutilizáveis (cards, tabelas, tags, estrelas)
│   ├── data.js              # Dados fictícios: produtos, pedidos, avaliações, equipe…
│   ├── state.js             # Estado em memória (carrinho e reservas)
│   ├── style.css            # Estilos globais
│   └── pages/
│       ├── internet.js      # Páginas públicas
│       ├── intranet.js      # Painel administrativo
│       └── extranet.js      # Área de fornecedores
└── .github/workflows/       # Deploy no GitHub Pages
```

> `src/App.vue`, `src/components/HelloWorld.vue` e `src/assets/vue.svg` são sobras do template inicial em Vue e não são usados.

## Publicação (GitHub Pages)

O deploy é automático a cada push na branch `SCCMC_Pansofia.-Alpha`, pelo workflow [`pages_vue.yml`](.github/workflows/pages_vue.yml). Também pode ser disparado manualmente na aba **Actions** (*Run workflow*).

Em **Settings › Pages**, a fonte deve estar como **GitHub Actions**.

> ⚠️ O workflow `deploy.yml` publica a partir da `main`. Enquanto os dois existirem, evite que ambos publiquem ao mesmo tempo, para que um deploy não sobrescreva o outro.

## Documentação

Toda a documentação do projeto está na [wiki](https://github.com/SCCMC-Pansofia/pansofia-web/wiki):

| Tema | Página |
| --- | --- |
| Contexto, problema e objetivos | [Introdução](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Introducao) · [Problema e Objetivos](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Problema-e-Objetivos) |
| Requisitos funcionais, de negócio e não funcionais | [Requisitos](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Requisitos) |
| Funcionalidades por módulo | [Documentação Funcional](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Documentacao-Funcional) |
| Fluxogramas | [Modelagem Lógica](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Modelagem-Logica) |
| Protótipos de baixa fidelidade | [Protótipos](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Prototipos) |
| **Modelo conceitual (MER), entidades e cardinalidades** | [**Banco de Dados**](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Banco-de-Dados) |
| Segurança e proteção de dados | [Segurança e LGPD](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Seguranca-e-LGPD) |

## Equipe

Projeto Integrador I e II · ADS · FATEC Santos – Rubens Lara, em parceria com o **Sebo Pansofia**. Integrantes, camadas e entregas estão na página [Equipe](https://github.com/SCCMC-Pansofia/pansofia-web/wiki/Equipe) da wiki.