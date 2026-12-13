import { state } from './state.js';
import { TIPOS } from './data.js';

const ico = {
  busca: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  user: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>',
  cart: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 7h14l-1.5 12h-11z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
};

export function layoutInternet(conteudo, rota, tipoAtivo = '') {
  const links = [['/catalogo', 'Coleções'], ['/recomendacoes', 'Recomendações'], ['/sobre', 'Sobre']];
  const noCatalogo = rota === '/catalogo';
  return `
  <header class="topo">
    <div class="topo-linha">
      <a class="logo" href="#/">Sebo Pansofia</a>
      <nav class="menu" aria-label="Principal">
        ${links.map(([h, t]) => `<a href="#${h}" class="${rota === h ? 'ativo' : ''}">${t}</a>`).join('')}
      </nav>
      <div class="icones">
        <form data-busca role="search" class="busca-topo"><input type="search" name="q" placeholder="Pesquisar" aria-label="Pesquisar no acervo" /><button aria-label="Buscar" type="submit">${ico.busca}</button></form>
        <a href="#/login" aria-label="Minha conta">${ico.user}</a>
        <a href="#/carrinho" aria-label="Carrinho" class="carrinho">${ico.cart}<span class="contador" data-contador>${state.carrinho.length}</span></a>
      </div>
    </div>
    ${noCatalogo ? `<nav class="subabas" aria-label="Tipos de mídia">
      <a href="#/catalogo" class="${!tipoAtivo ? 'ativo' : ''}">Todos</a>
      ${Object.entries(TIPOS).map(([k, t]) => `<a href="#/catalogo/${k}" class="${tipoAtivo === k ? 'ativo' : ''}">${t.nome}</a>`).join('')}
    </nav>` : ''}
  </header>
  <main id="conteudo">${conteudo}</main>
  <footer class="rodape">
    <div class="rodape-grade">
      <div><div class="logo">Sebo Pansofia</div><p>Curadores das mídias físicas mais belas do mundo. Preservando a experiência tátil para a próxima geração de colecionadores.</p></div>
      <div><h4>Explorar</h4><a href="#/catalogo/livros">Livros</a><a href="#/catalogo/hqs">Quadrinhos</a><a href="#/catalogo/vinis">Vinil</a><a href="#/catalogo/cds">CDs</a></div>
      <div><h4>Atendimento</h4><a href="#/sobre">Nossa história</a><a href="#/reservas">Minhas reservas</a><a href="#/avaliacoes">Avaliações</a><a href="#/sobre">Contato</a></div>
      <div><h4>Áreas restritas</h4><a href="#/acesso">Funcionários (Intranet)</a><a href="#/acesso">Fornecedores (Extranet)</a><p class="peq">Centro de Santos – SP<br />contato@sebopansofia.com.br</p></div>
    </div>
    <div class="rodape-fim">© 2026 Sebo Pansofia. Protótipo acadêmico – Projeto Integrador ADS II – dados fictícios.</div>
  </footer>`;
}

const MENU_INTRANET = [
  ['/intranet', 'Visão Geral'], ['/intranet/cadastrar', 'Cadastrar'], ['/intranet/estoque', 'Estoque'],
  ['/intranet/pedidos', 'Pedidos'], ['/intranet/avaliacoes', 'Avaliações'], ['/intranet/equipe', 'Equipe'],
  ['/intranet/permissoes', 'Permissões'], ['/intranet/configuracoes', 'Configurações'],
];
const MENU_EXTRANET = [
  ['/extranet', 'Visão Geral'], ['/extranet/perfil', 'Perfil'], ['/extranet/propostas', 'Propostas'],
  ['/extranet/produtos-oferecidos', 'Produtos oferecidos'], ['/extranet/negociacoes', 'Negociações'],
  ['/extranet/historico', 'Histórico'], ['/extranet/eventos', 'Eventos'], ['/extranet/chat', 'Chat'],
];

export function layoutArea(area, conteudo, rota) {
  const menu = area === 'intranet' ? MENU_INTRANET : MENU_EXTRANET;
  const nome = area === 'intranet' ? 'Intranet' : 'Extranet';
  const quem = area === 'intranet' ? 'Admin' : 'Fornecedor';
  return `
  <div class="area area-${area}">
    <aside class="lateral">
      <a class="logo" href="#/">Sebo Pansofia</a>
      <p class="area-nome">${nome} · ${area === 'intranet' ? 'Equipe' : 'Fornecedores'}</p>
      <nav aria-label="Menu da área">
        ${menu.map(([h, t]) => `<a href="#${h}" class="${rota === h ? 'ativo' : ''}">${t}</a>`).join('')}
      </nav>
      <a class="sair" href="#/">← Sair para o site</a>
    </aside>
    <div class="area-direita">
      <div class="area-topo"><span>${quem}</span><span class="avatar">${quem[0]}</span></div>
      <main id="conteudo" class="area-conteudo">${conteudo}</main>
    </div>
  </div>`;
}
