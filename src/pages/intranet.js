import { produtos, TIPOS, pedidos, avaliacoes, equipe, PERMISSOES, permissoesPorPessoa, img, brl } from '../data.js';
import { tabela, statusTag, estrelas } from '../components.js';

const kpi = (t, v, extra = '') => `<div class="kpi ${extra}"><span>${t}</span><strong>${v}</strong></div>`;
const cab = (t, s, btn = '') => `<div class="area-cab"><div><h1>${t}</h1><p class="muted">${s}</p></div>${btn}</div>`;

export function dashboard() {
  return `${cab('Visão Geral', 'Resumo da operação do Sebo Pansofia.')}
  <div class="kpis">${kpi('Total de itens', '1.432')}${kpi('Itens sem vídeo', '24', 'alerta')}${kpi('Reservas ativas', '12')}${kpi('Valor total', 'R$ 84k')}</div>
  <h2>Comunicados internos</h2><div class="caixa">📢 Inventário do setor de vinil na próxima segunda-feira.</div>
  <h2>Últimos pedidos</h2>${tabela(['#', 'Cliente', 'Total', 'Status'], pedidos.map((p) => [p.id, p.cliente, brl(p.total), statusTag(p.status)]))}`;
}

export function cadastrar() {
  return `${cab('Cadastrar novo Produto', 'Adicione um novo item à coleção curada do Sebo Pansofia.')}
  <form class="form-adm" data-fake>
    <div class="abas-adm"><span class="ativo">Livros</span><span>HQs</span><span>Vinil</span><span>CDs</span></div>
    <div class="cad-grade">
      <div class="form">
        <label>Título <input placeholder="Digite o título completo..." /></label>
        <label>Autor <input placeholder="Nome completo do autor..." /></label>
        <div class="duas"><label>Ano <input placeholder="AAAA" /></label><label>ISBN (livros pré-1965 não têm) <input placeholder="978-..." /></label></div>
        <fieldset><legend>Gênero</legend><div class="chk-grade">${['Ficção', 'Filosofia', 'Arte', 'Poesia', 'História', 'Religião'].map((g) => `<label class="chk"><input type="checkbox" /> ${g}</label>`).join('')}</div></fieldset>
        <label>Idioma <select><option>Português</option><option>Inglês</option><option>Espanhol</option></select></label>
        <fieldset><legend>Condição</legend><div class="chk-grade">${['Novo', 'Semi-novo', 'Usado', 'Desgastado'].map((c, i) => `<label class="chk"><input type="radio" name="cond" ${i === 2 ? 'checked' : ''} /> ${c}</label>`).join('')}</div></fieldset>
        <label>Busca rápida por ISBN (API externa) <input placeholder="Buscar na base de dados..." /></label>
      </div>
      <div class="form">
        <label class="upload">Upload de capa<input type="file" accept="image/*" /></label>
        <label class="upload">Upload de vídeo do produto<input type="file" accept="video/*" /><small>Frente, costas, lateral e interior</small></label>
        <label>Preço (R$) <input type="number" placeholder="0,00" /></label>
        <button class="btn btn-vinho" type="submit">Finalizar cadastro</button>
        <button class="btn btn-borda-v" type="button" data-fake-btn>Salvar rascunho</button>
      </div>
    </div>
  </form>`;
}

export function estoque() {
  return `${cab('Controle de Estoque', 'Visualize e organize o acervo de livros, HQs, vinis e CDs.', '<button class="btn btn-vinho" data-fake-btn>+ Novo item</button>')}
  <div class="kpis">${kpi('Total de itens', '1.432')}${kpi('Itens sem vídeo', '24', 'alerta')}${kpi('Reservas ativas', '12')}${kpi('Valor total', 'R$ 84k')}</div>
  <div class="chips-adm"><span class="ativo">Todos</span>${Object.values(TIPOS).map((t) => `<span>${t.nome}</span>`).join('')}</div>
  ${tabela(['Item', 'Tipo', 'Vídeo', 'Qtd', 'Preço', 'Status', 'Ações'],
    produtos.map((p) => [`<span class="item-mini"><img src="${img(p.img)}" alt="" />${p.titulo}</span>`, TIPOS[p.tipo].nome, p.id % 5 === 0 ? '—' : '▶', p.qtd, brl(p.preco), statusTag(p.qtd > 1 ? 'Em estoque' : 'Última unidade'), '<button class="btn btn-sm btn-borda-v" data-fake-btn>Editar</button>']))}`;
}

export function pedidosAdm() {
  return `${cab('Pedidos', 'Acompanhe compras, retiradas e envios.')}
  ${tabela(['#', 'Cliente', 'Entrega', 'Total', 'Status'], pedidos.map((p) => [p.id, p.cliente, p.entrega, brl(p.total), statusTag(p.status)]))}`;
}

export function avaliacoesAdm() {
  return `${cab('Gerenciamento de Avaliações', 'Responda e monitore o feedback dos clientes.')}
  <div class="kpis">${kpi('Nota média geral', '4.8 / 5.0')}${kpi('Avaliações no mês', '142')}${kpi('Respostas enviadas', '92%')}</div>
  <div class="lista">${avaliacoes.map((a) => `<div class="linha coluna"><div><span class="estrelas">${estrelas(a.nota)}</span> <strong>${a.cliente}</strong> – ${a.produto} ${statusTag(a.tag)}</div><p>${a.texto}</p>
    ${a.resposta ? `<p class="resposta"><strong>Resposta:</strong> ${a.resposta}</p>` : `<form class="form" data-fake><label>Escrever resposta<textarea rows="2" placeholder="Agradeça e esclareça..."></textarea></label><button class="btn btn-sm btn-vinho" type="submit">Enviar resposta</button></form>`}</div>`).join('')}</div>`;
}

export function equipePag() {
  return `${cab('Gestão de Equipe', 'Visualize e gerencie as permissões dos colaboradores.', '<button class="btn btn-vinho" data-fake-btn>+ Adicionar novo membro</button>')}
  ${tabela(['Membro', 'E-mail', 'Cargo', 'Nível de acesso', 'Status'], equipe.map((e) => [`<span class="item-mini"><span class="avatar">${e.nome[0]}</span>${e.nome}</span>`, e.email, e.cargo, e.nivel, statusTag(e.status)]))}
  <div class="kpis">${kpi('Atividades recentes', '12 ações')}${kpi('Taxa de conformidade', '+13%')}</div>`;
}

export function permissoes() {
  return `${cab('Permissões', 'O administrador define o que cada colaborador pode acessar.')}
  ${tabela(['Colaborador', ...PERMISSOES], equipe.map((f) => [f.nome, ...PERMISSOES.map((p) => `<input type="checkbox" aria-label="${f.nome} – ${p}" ${permissoesPorPessoa[f.nome].includes(p) ? 'checked' : ''} />`)]))}`;
}

export function configuracoes() {
  return `${cab('Configurações do sebo', 'Informações institucionais exibidas no site.')}
  <form class="form form-adm" data-fake><label>Nome <input value="Sebo Pansofia" /></label><label>Biografia <textarea rows="3">Sebo independente no centro de Santos, com cerca de 20 mil exemplares.</textarea></label>
  <label>Endereço <input value="Centro, Santos – SP" /></label><label>Contato <input value="contato@sebopansofia.com.br" /></label><button class="btn btn-vinho" type="submit">Salvar</button></form>`;
}
