import './style.css';
import { state } from './state.js';
import { cardProduto } from './components.js';
import { layoutInternet, layoutArea } from './layout.js';
import * as net from './pages/internet.js';
import * as intra from './pages/intranet.js';
import * as extra from './pages/extranet.js';

const app = document.getElementById('app');

// Tabela de rotas: caminho -> função que devolve o HTML da página
const rotas = {
  '/': () => net.home(),
  '/catalogo': (p, q) => net.catalogo('', q.get('q') || ''),
  '/produto': (p) => net.produto(p),
  '/carrinho': () => net.carrinho(),
  '/checkout': () => net.checkout(),
  '/reservas': () => net.reservas(),
  '/minha-conta': () => net.login(),
  '/cadastro': () => net.cadastro(),
  '/acesso': () => net.acesso(),
  '/acesso-cliente': () => net.cadastro(),
  '/contato': () => net.sobre(),
  '/avaliacoes': () => net.avaliacoesPublicas(),
  '/recomendacoes': () => net.recomendacoesPag(),
  '/sobre': () => net.sobre(),
  '/login': () => net.login(),
};
const rotasIntranet = {
  '': intra.dashboard, cadastrar: intra.cadastrar, estoque: intra.estoque, pedidos: intra.pedidosAdm,
  avaliacoes: intra.avaliacoesAdm, equipe: intra.equipePag, permissoes: intra.permissoes,
  configuracoes: intra.configuracoes,
};
const rotasExtranet = {
  '': extra.dashboard, perfil: extra.perfil, propostas: extra.propostasPag,
  'produtos-oferecidos': extra.produtosOferecidos, negociacoes: extra.negociacoes,
  historico: extra.historico, eventos: extra.eventosPag, chat: extra.chat,
};

function render() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const [caminho, queryStr = ''] = hash.split('?');
  const query = new URLSearchParams(queryStr);
  const partes = caminho.split('/').filter(Boolean);
  const raiz = partes[0] || '';
  let html;

  if (raiz === 'intranet' || raiz === 'extranet') {
    const mapa = raiz === 'intranet' ? rotasIntranet : rotasExtranet;
    const pagina = mapa[partes[1] || ''];
    html = layoutArea(raiz, pagina ? pagina() : '<h1>Página não encontrada</h1>', '/' + partes.join('/'));
  } else {
    let conteudo;
    if (raiz === 'catalogo' && partes[1]) conteudo = net.catalogo(partes[1], query.get('q') || '');
    else if (raiz === 'produto') conteudo = net.produto(partes[1]);
    else {
      const f = rotas['/' + raiz];
      conteudo = f ? f(partes[1], query) : '<h1>Página não encontrada</h1><a href="#/">Voltar ao início</a>';
    }
    html = layoutInternet(conteudo, '/' + raiz, raiz === 'catalogo' ? partes[1] || '' : '');
  }

  app.innerHTML = html;
  window.scrollTo(0, 0);
  ligarEventos();
}

function ligarEventos() {
  app.querySelector('[data-busca]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    location.hash = '/catalogo?q=' + encodeURIComponent(new FormData(e.target).get('q'));
  });

  // Catálogo: filtros em camadas (texto + formato + gênero + preço + condição) e ordenação
  const filtros = app.querySelector('[data-filtros]');
  if (filtros) {
    const dados = JSON.parse(app.querySelector('[data-dados]').textContent);
    const generos = new Set();
    const aplicar = () => {
      const q = app.querySelector('[data-q]').value.toLowerCase();
      const formatos = [...filtros.querySelectorAll('[data-formato]:checked')].map((c) => c.value);
      const preco = Number(filtros.querySelector('[data-preco]').value);
      const cond = filtros.querySelector('[data-cond]:checked').value;
      const ordem = app.querySelector('[data-ordem]').value;
      filtros.querySelector('[data-preco-v]').textContent = preco >= 500 ? 'R$500+' : 'até R$' + preco;
      let res = dados.filter((p) =>
        (p.titulo + ' ' + p.autor).toLowerCase().includes(q) &&
        (!formatos.length || formatos.includes(p.formato.split(',')[0])) &&
        (!generos.size || generos.has(p.genero)) && (preco >= 500 || p.preco <= preco) && (!cond || p.estado === cond));
      if (ordem === 'menor') res.sort((a, b) => a.preco - b.preco);
      if (ordem === 'maior') res.sort((a, b) => b.preco - a.preco);
      if (ordem === 'az') res.sort((a, b) => a.titulo.localeCompare(b.titulo));
      app.querySelector('[data-lista]').innerHTML = res.length ? res.map(cardProduto).join('') : '<p>Nenhum item encontrado.</p>';
      app.querySelector('[data-contagem]').textContent = `${res.length} resultados encontrados`;
    };
    filtros.querySelectorAll('[data-genero]').forEach((b) => b.addEventListener('click', () => {
      const g = b.dataset.genero;
      generos.has(g) ? generos.delete(g) : generos.add(g);
      b.classList.toggle('ativo');
      aplicar();
    }));
    filtros.addEventListener('input', aplicar);
    app.querySelector('[data-q]').addEventListener('input', aplicar);
    app.querySelector('[data-ordem]').addEventListener('change', aplicar);
    aplicar();
  }
  ligarAcoesProduto();

  app.querySelector('[data-checkout]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.carrinho = [];
    app.querySelector('#conteudo').innerHTML = `<div class="pagina"><h1>Pedido realizado!</h1><p>Este é apenas um protótipo – nenhum pedido real foi criado.</p><a class="btn btn-vinho" href="#/">Voltar ao início</a></div>`;
    atualizarContadores();
  });

  // Acesso restrito: escolhe a área (Intranet ou Extranet)
  app.querySelector('[data-acesso]')?.addEventListener('submit', (e) => {
    e.preventDefault();
    location.hash = '/' + e.target.querySelector('[name=perfil]:checked').value;
  });

  app.querySelectorAll('[data-fake]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    avisar('Ação demonstrativa: será implementada nas próximas etapas.');
  }));
  app.querySelectorAll('[data-fake-btn]').forEach((b) => b.addEventListener('click', () =>
    avisar('Ação demonstrativa: será implementada nas próximas etapas.')));
}

function ligarAcoesProduto() {
  app.querySelectorAll('[data-add]').forEach((b) => (b.onclick = () => {
    state.carrinho.push(Number(b.dataset.add));
    atualizarContadores();
    avisar('Item adicionado ao carrinho.');
  }));
  app.querySelectorAll('[data-remover]').forEach((b) => (b.onclick = () => {
    state.carrinho.splice(Number(b.dataset.remover), 1);
    render();
  }));
  app.querySelectorAll('[data-reservar]').forEach((b) => (b.onclick = () => {
    const id = Number(b.dataset.reservar);
    if (!state.reservas.some((r) => r.id === id)) state.reservas.push({ id, ate: 'daqui a 4 dias' });
    location.hash = '/reservas';
  }));
}

function atualizarContadores() {
  const c = app.querySelector('[data-contador]');
  if (c) c.textContent = state.carrinho.length;
}

let timer;
function avisar(msg) {
  let el = document.getElementById('aviso');
  if (!el) {
    el = document.createElement('div');
    el.id = 'aviso';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('visivel');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('visivel'), 2200);
}

// Botões de acessibilidade (presentes em todas as páginas, como no protótipo)
function acessibilidade() {
  const root = document.documentElement;
  let tamanho = 100;
  const w = document.createElement('div');
  w.className = 'a11y';
  w.innerHTML = `
    <div class="a11y-painel" hidden>
      <button data-a="mais">A+ <span>Aumentar fonte</span></button>
      <button data-a="menos">A- <span>Diminuir fonte</span></button>
      <button data-a="contraste">◐ <span>Alto contraste</span></button>
      <button data-a="escuro">☾ <span>Modo escuro</span></button>
      <button data-a="links"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10.5 13.5a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1"/><path d="M13.5 10.5a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1"/></svg> <span>Destacar links</span></button>
      <button data-a="pausar">⊘ <span>Pausar animações</span></button>
    </div>
    <button class="a11y-btn" data-a="abrir" aria-label="Opções de acessibilidade"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" focusable="false"><circle cx="12" cy="4.8" r="2.1"/><path d="M5 8.4Q12 10.2 19 8.4" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/><path d="M9.2 8.9h5.6V20h-2.1v-5.2h-1.4V20H9.2z"/></svg></button>
    <button class="a11y-btn libras" data-a="libras" aria-label="Libras (demonstrativo)"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.8 7.4v5.8a6.2 6.2 0 0 0 12.4 0v-2.8h-2.5V6.4"/><path d="M9.3 5.2v5.6M12.5 4v6.8"/><path d="M10.6 17.8c0-2 1.1-3.2 3.2-3.2"/></svg></button>`;
  document.body.appendChild(w);
  w.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (!a) return;
    if (a === 'abrir') { const p = w.querySelector('.a11y-painel'); p.hidden = !p.hidden; }
    if (a === 'mais') tamanho = Math.min(150, tamanho + 10);
    if (a === 'menos') tamanho = Math.max(80, tamanho - 10);
    if (a === 'contraste') root.classList.toggle('alto-contraste');
    if (a === 'escuro') root.classList.toggle('modo-escuro');
    if (a === 'links') root.classList.toggle('destacar-links');
    if (a === 'pausar') root.classList.toggle('sem-animacao');
    if (a === 'libras') avisar('Tradutor de Libras: funcionalidade prevista para as próximas etapas.');
    root.style.fontSize = tamanho + '%';
  });
}

window.addEventListener('hashchange', render);
render();
acessibilidade();