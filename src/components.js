import { img, brl, TIPOS } from './data.js';

export const estrelas = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

export function cardProduto(p) {
  return `<article class="card-prod">
    <a class="card-img" href="#/produto/${p.id}">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
      <img src="${img(p.img)}" alt="Capa de ${p.titulo}" loading="lazy" />
    </a>
    <small class="cat">${p.genero}</small>
    <h3><a href="#/produto/${p.id}">${p.titulo}</a></h3>
    <p class="autor">${p.autor}</p>
    <p class="preco">${brl(p.preco)}</p>
  </article>`;
}

export function tabela(cabecalho, linhas) {
  return `<div class="tabela-wrap"><table>
    <thead><tr>${cabecalho.map((c) => `<th>${c}</th>`).join('')}</tr></thead>
    <tbody>${linhas.map((l) => `<tr>${l.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}
export const statusTag = (s) => `<span class="status">${s}</span>`;
export const tipoNome = (k) => TIPOS[k].nome;
