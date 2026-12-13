import { produtos, TIPOS, categorias, maisVendidos, autores, criticas, avaliacoes, img, brl } from '../data.js';
import { state } from '../state.js';
import { cardProduto, estrelas } from '../components.js';

export function home() {
  return `
  <section class="hero">
    <div class="hero-int">
      <span class="selo">Acervo vivo · atualizado diariamente</span>
      <h1>Cada exemplar tem uma história. <em>E um vídeo.</em></h1>
      <p>O Sebo Pansofia digitalizou seu vasto acervo de livros, HQs, mangás, vinis e CDs. Agora você pode garimpar, reservar e comprar com a confiança de ver o estado real de cada item através de vídeos exclusivos de alta definição.</p>
      <div class="numeros"><div><strong>12k+</strong><span>itens catalogados</span></div><div><strong>39</strong><span>anos de sebo</span></div><div><strong>100%</strong><span>com vídeo</span></div></div>
      <div class="botoes"><a class="btn btn-ouro" href="#/catalogo">Explorar catálogo →</a><a class="btn btn-borda" href="#/recomendacoes">Recomendações do Livrista</a></div>
    </div>
    <div class="faixa"><div><b>Vídeo de cada item</b><span>veja o estado real antes de comprar</span></div><div><b>Entrega ou retirada</b><span>você escolhe como receber</span></div><div><b>7 dias para devolução</b><span>compra protegida e segura</span></div></div>
  </section>

  <section class="secao"><h2>Navegue por Categoria</h2><p class="sub">Explore nossos departamentos especializados.</p>
    <div class="cat-grade">
      ${categorias.map((c) => `<a class="cat-card" href="#/catalogo/${c.k}"><img src="${img(c.img)}" alt="" /><span>${c.nome}</span></a>`).join('')}
    </div>
  </section>

  <section class="secao peach"><div class="secao-int">
    <div class="secao-cab"><div><h2>Os Mais Vendidos</h2><p class="sub">Itens selecionados que definem o cenário cultural atual.</p></div><a class="link-sub" href="#/catalogo">Ver todos os mais vendidos</a></div>
    <div class="grade grade-5">${maisVendidos.map((id) => cardProduto(produtos.find((p) => p.id === id))).join('')}</div>
  </div></section>

  <section class="secao news"><div>
    <small class="eyebrow">O resumo semanal</small>
    <h2>Histórias Curadas na Sua Caixa de Entrada</h2>
    <p>Junte-se a mais de 50.000 colecionadores que recebem entrevistas exclusivas com autores, destaques de artistas e acesso prioritário a lançamentos raros.</p>
    <form class="news-form" data-fake><input type="email" placeholder="Seu endereço de e-mail" aria-label="E-mail" /><button type="submit">Inscrever-se</button></form>
  </div><img src="${img('lampada')}" alt="Livros ao lado de uma luminária" /></section>`;
}

export function catalogo(tipo = '', query = '') {
  const lista = produtos.filter((p) => !tipo || p.tipo === tipo);
  const generos = [...new Set(lista.map((p) => p.genero))];
  const formatos = [...new Set(lista.map((p) => p.formato.split(',')[0]))];
  return `
  <div class="catalogo">
    <aside class="filtros-lat" data-filtros>
      <h2>Coleções</h2><small class="eyebrow">Seleção especial</small>
      <h4>Tipo</h4>
      ${formatos.map((f) => `<label class="chk"><input type="checkbox" data-formato value="${f}" /> ${f}</label>`).join('')}
      <h4>Gênero</h4>
      <div class="chips">${generos.map((g) => `<button type="button" class="chip" data-genero="${g}">${g}</button>`).join('')}</div>
      <h4>Faixa de preço</h4>
      <input type="range" min="0" max="500" value="500" data-preco /><div class="faixa-preco"><span>R$0</span><span data-preco-v>R$500+</span></div>
      <h4>Condição</h4>
      ${['', 'Novo', 'Excelente', 'Bom'].map((c) => `<label class="chk"><input type="radio" name="cond" data-cond value="${c}" ${c === '' ? 'checked' : ''} /> ${c || 'Qualquer'}</label>`).join('')}
      <a class="btn btn-vinho" href="#/acesso-cliente">Faça parte do clube</a>
    </aside>
    <section class="catalogo-main">
      <div class="busca-grande"><input type="search" data-q value="${query}" placeholder="Pesquisar no arquivo..." aria-label="Pesquisar no arquivo" /></div>
      <div class="catalogo-cab">
        <small class="crumb">Arquivo › ${tipo ? TIPOS[tipo].nome : 'Todos'} › Novidades</small>
        <div><span data-contagem></span> <label>Ordenar por: <select data-ordem><option value="">Seleção Especial</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="az">A–Z</option></select></label></div>
      </div>
      <div class="grade grade-3" data-lista></div>
      <div class="paginacao"><button aria-label="Anterior">‹</button><button class="ativo">1</button><button>2</button><button>3</button><span>…</span><button aria-label="Próxima">›</button></div>
    </section>
    <script type="application/json" data-dados>${JSON.stringify(lista)}</script>
  </div>`;
}

export function produto(id) {
  const p = produtos.find((x) => x.id === Number(id));
  if (!p) return `<div class="pagina"><h1>Produto não encontrado</h1><a href="#/catalogo">Voltar ao catálogo</a></div>`;
  const similares = produtos.filter((x) => x.id !== p.id && x.tipo === p.tipo).concat(produtos.filter((x) => x.tipo !== p.tipo)).slice(0, 4);
  return `
  <div class="pagina">
    <small class="crumb">Catálogo › ${TIPOS[p.tipo].nome} › ${p.titulo}</small>
    <div class="produto">
      <div>
        <div class="produto-capa"><img src="${img(p.img)}" alt="Capa de ${p.titulo}" /></div>
        <div class="produto-botoes"><button class="btn btn-borda-v" data-fake-btn>▶ Ver prévia em vídeo</button><button class="btn btn-borda-v" data-fake-btn aria-label="Favoritar">♡</button></div>
      </div>
      <div>
        <small class="eyebrow">${p.badge || 'Acervo'} · ${p.ano}</small>
        <h1>${p.titulo}</h1>
        <p class="autor-i">Por ${p.autor}</p>
        <p>${p.desc}</p>
        <div class="ficha"><div><small>ISBN-13</small><b>${p.isbn}</b></div><div><small>Formato</small><b>${p.formato}</b></div><div><small>Condição</small><b>${p.estado}</b></div></div>
        <div class="compra">
          <div class="preco-g">${brl(p.preco)} ${p.precoAntigo ? `<s>${brl(p.precoAntigo)}</s>` : ''}</div>
          <button class="btn btn-vinho btn-bloco" data-add="${p.id}">Comprar agora</button>
          <button class="btn btn-borda-v btn-bloco" data-reservar="${p.id}">Reservar para retirada</button>
          <small>Frete cortesia para membros do Sebo Pansofia.</small>
        </div>
        <details><summary>Condição &amp; procedência</summary><p>Estado de conservação: ${p.estado}. O vídeo de evidência mostra frente, costas, lateral e interior do exemplar.</p></details>
        <details><summary>Envio &amp; devoluções</summary><p>Envio para todo o Brasil ou retirada no centro de Santos. Devolução em até 7 dias.</p></details>
      </div>
    </div>
    <h2 class="titulo-sec">Tesouros Semelhantes</h2>
    <div class="grade grade-4">${similares.map(cardProduto).join('')}</div>
  </div>`;
}

export function carrinho() {
  const itens = state.carrinho.map((id) => produtos.find((p) => p.id === id));
  const total = itens.reduce((s, p) => s + p.preco, 0);
  if (!itens.length) return `<div class="pagina"><h1>Carrinho</h1><p>Seu carrinho está vazio.</p><a class="btn btn-vinho" href="#/catalogo">Explorar catálogo</a></div>`;
  return `<div class="pagina"><h1>Carrinho</h1>
  <div class="lista">${itens.map((p, i) => `<div class="linha"><img class="mini" src="${img(p.img)}" alt="" /><div class="grow"><strong>${p.titulo}</strong><br /><span class="muted">${p.autor} · ${p.estado}</span></div><div>${brl(p.preco)} <button class="btn btn-sm btn-borda-v" data-remover="${i}">Remover</button></div></div>`).join('')}</div>
  <p class="total">Total: ${brl(total)}</p><a class="btn btn-vinho" href="#/checkout">Ir para o checkout</a></div>`;
}

export function checkout() {
  const total = state.carrinho.reduce((s, id) => s + produtos.find((p) => p.id === id).preco, 0);
  return `<div class="pagina"><h1>Checkout</h1>
  <form class="form" data-checkout>
    <fieldset><legend>Como deseja receber?</legend>
      <label class="chk"><input type="radio" name="entrega" checked /> Retirada presencial no sebo (centro de Santos)</label>
      <label class="chk"><input type="radio" name="entrega" /> Envio (delivery)</label></fieldset>
    <label>Nome completo <input required placeholder="Seu nome" /></label>
    <label>E-mail <input type="email" required placeholder="voce@email.com" /></label>
    <label>Endereço (somente para envio) <input placeholder="Rua, número, bairro" /></label>
    <p class="total">Total: ${brl(total)}</p>
    <button class="btn btn-vinho" type="submit">Finalizar pedido (demonstração)</button>
  </form></div>`;
}

export function reservas() {
  const itens = state.reservas.map((r) => ({ ...r, p: produtos.find((p) => p.id === r.id) }));
  return `<div class="pagina"><h1>Reservas</h1><p class="muted">O item fica travado no estoque por tempo limitado após a reserva (limite de 5 produtos por cliente).</p>
  ${itens.length ? `<div class="lista">${itens.map((r) => `<div class="linha"><img class="mini" src="${img(r.p.img)}" alt="" /><div class="grow"><strong>${r.p.titulo}</strong><br /><span class="muted">Reservado até ${r.ate}</span></div><a class="btn btn-sm btn-vinho" href="#/produto/${r.p.id}">Ver</a></div>`).join('')}</div>` : '<p>Nenhuma reserva ativa.</p>'}</div>`;
}

const fundoAuth = (titulo, sub, corpo) => `<section class="auth"><div class="auth-card"><div class="logo">Sebo Pansofia</div><small class="eyebrow">${sub}</small><h1 class="vh">${titulo}</h1>${corpo}</div></section>`;

export function login() {
  return fundoAuth('Entrar', 'Registrando sua conta', `
  <form class="form" data-fake><label>E-mail <input type="email" placeholder="exemplo@email.com" /></label>
  <label>Senha <input type="password" placeholder="••••••••" /></label>
  <button class="btn btn-vinho btn-bloco" type="submit">Entrar →</button></form>
  <p class="centro">Ainda não possui uma conta? <a href="#/cadastro"><b>Realizar cadastro</b></a></p>
  <p class="centro peq"><a href="#/avaliacoes">Meus pedidos e avaliações</a> · <a href="#/reservas">Reservas</a></p>`);
}

export function cadastro() {
  return fundoAuth('Criar conta', 'Registrando sua conta', `
  <form class="form" data-fake><label>Nome <input placeholder="Seu nome completo" /></label><label>CPF <input placeholder="000.000.000-00" /></label>
  <label>E-mail <input type="email" placeholder="exemplo@email.com" /></label><label>Senha <input type="password" placeholder="••••••••" /></label>
  <button class="btn btn-vinho btn-bloco" type="submit">Cadastrar</button></form>
  <p class="centro">Já possui uma conta? <a href="#/login"><b>Login</b></a></p>`);
}

export function acesso() {
  return `<section class="auth auth-escuro"><div class="auth-card">
    <div class="logo">Sebo Pansofia – Acesso Restrito</div><small class="eyebrow">Área para gestão do acervo</small>
    <form class="form" data-acesso>
      <div class="perfis" role="radiogroup" aria-label="Tipo de acesso">
        <label><input type="radio" name="perfil" value="intranet" checked /> Funcionário</label>
        <label><input type="radio" name="perfil" value="intranet" /> Administrador</label>
        <label><input type="radio" name="perfil" value="extranet" /> Fornecedor</label>
      </div>
      <label>E-mail <input type="email" placeholder="usuario@sebopansofia.com.br" /></label>
      <label>Senha <input type="password" placeholder="••••••••" /></label>
      <button class="btn btn-vinho btn-bloco" type="submit">Entrar</button>
    </form>
    <p class="centro peq">Protótipo: sem autenticação real. Funcionário/Administrador → Intranet · Fornecedor → Extranet.</p>
    <p class="centro peq"><a href="#/">← Voltar ao site</a></p></div></section>`;
}

export function avaliacoesPublicas() {
  return `<div class="pagina"><h1>Avaliações dos clientes</h1>
  <div class="lista">${avaliacoes.map((a) => `<div class="linha coluna"><div><span class="estrelas">${estrelas(a.nota)}</span> <strong>${a.cliente}</strong> sobre <em>${a.produto}</em></div><p>${a.texto}</p>${a.resposta ? `<p class="resposta"><strong>Sebo Pansofia:</strong> ${a.resposta}</p>` : ''}</div>`).join('')}</div>
  <h2 class="titulo-sec">Avalie sua compra</h2>
  <form class="form" data-fake><label>Nota <select><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></label>
  <label>Comentário <textarea rows="3" placeholder="Conte como foi sua experiência"></textarea></label><button class="btn btn-vinho" type="submit">Enviar avaliação</button></form>
  <p class="muted">Precisa devolver um item? <a href="#/sobre">Fale conosco</a> em até 7 dias da entrega.</p></div>`;
}

export function recomendacoesPag() {
  return `
  <section class="rec-hero"><small class="eyebrow">Curadoria especializada</small><h1>Recomendações do Livrista</h1>
    <p><em>"Um livro não é apenas um objeto de papel; é um fragmento de alma preservado pelo tempo. Nossa seleção mensal reflete a busca incessante pelo conhecimento e pela beleza literária."</em></p></section>
  <section class="pagina"><div class="secao-cab"><h2>Autores Populares</h2><a class="link-sub" href="#/catalogo">Ver todos os arquivos</a></div>
    <div class="autores">${autores.map((a) => `<a class="autor" href="#/catalogo"><img src="${img(a.img)}" alt="Retrato de ${a.nome}" /><b>${a.nome}</b><small>${a.estilo}</small></a>`).join('')}</div>
    <h2 class="titulo-sec centro">Aclamados pela Crítica</h2>
    <div class="criticas">${criticas.map((c) => `<article class="critica"><small class="eyebrow">${c.autor}</small><h3>${c.obra}</h3><blockquote>“${c.frase}”</blockquote><small>— ${c.fonte}</small><a href="#/catalogo">Explorar obra →</a></article>`).join('')}</div>
  </section>
  <section class="manifesto"><div><small class="eyebrow">Nossa missão</small><h2>Preservando o Legado Humano</h2><p>No Sebo Pansofia, acreditamos que livro é além da moda; somos os guardiões de edições que contam a história da humanidade.</p><div class="numeros"><div><strong>2k+</strong><span>Volumes catalogados</span></div><div><strong>15+</strong><span>Anos de curadoria</span></div></div></div><img src="${img('lampada')}" alt="" /></section>`;
}

export function sobre() {
  return `
  <section class="sobre"><blockquote>“Pansofia é um sebo independente, focado em fazer a diferença em Santos e região, contribuindo para cultura e democratização do acesso às mais diferentes obras.”</blockquote><img src="${img('lampada')}" alt="Livros e luminária" /></section>
  <section class="pagina"><p class="texto-l">O Pansofia atua na comercialização de mídias culturais novas e usadas na Baixada Santista, com cerca de 20 mil exemplares no centro de Santos – SP. Nossa missão é dar nova vida a livros, quadrinhos, vinis e CDs.</p>
  <div class="duas"><div><h2>Onde nos encontrar</h2><div class="mapa">📍 Centro, Santos – SP<br /><small>(mapa interativo em breve)</small></div></div>
  <form class="form caixa" data-fake><h2>Entre em contato</h2><p class="peq">Telefone: (13) 0000-0000 · E-mail: contato@sebopansofia.com.br</p>
    <label>Nome <input placeholder="Seu nome" /></label><label>E-mail <input type="email" /></label><label>Assunto <select><option>Dúvida</option><option>Devolução</option><option>Quero vender meus itens</option></select></label>
    <label>Mensagem <textarea rows="4"></textarea></label><button class="btn btn-vinho" type="submit">Enviar mensagem</button></form></div></section>`;
}
