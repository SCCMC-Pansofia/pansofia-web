import { propostas, eventos, mensagens } from '../data.js';
import { tabela, statusTag } from '../components.js';

export function dashboard() {
  return `
  <h1>Olá, fornecedor!</h1>
  <div class="kpis">
    <div class="kpi"><span>Propostas abertas</span><strong>2</strong></div>
    <div class="kpi"><span>Negociações</span><strong>1</strong></div>
    <div class="kpi"><span>Próximos eventos</span><strong>${eventos.length}</strong></div>
  </div>
  <h2>Atalhos</h2>
  <p><a class="btn btn-vinho" href="#/extranet/propostas">Enviar proposta</a> <a class="btn btn-borda-v" href="#/extranet/chat">Falar com o sebo</a></p>`;
}

export function perfil() {
  return `<h1>Perfil do fornecedor</h1>
  <form class="form" data-fake>
    <label>Nome / Razão social <input value="Livraria Maré Alta" /></label>
    <label>E-mail <input type="email" value="contato@marealta.com" /></label>
    <label>Telefone <input value="(13) 90000-0000" /></label>
    <button class="btn btn-vinho" type="submit">Salvar</button>
  </form>`;
}

export function propostasPag() {
  return `<h1>Propostas</h1>
  <form class="form" data-fake>
    <h2>Nova proposta de fornecimento</h2>
    <label>Tipo <select><option>Venda</option><option>Doação</option></select></label>
    <label>Descrição dos itens <textarea rows="3"></textarea></label>
    <label>Valor pretendido (R$) <input type="number" /></label>
    <button class="btn btn-vinho" type="submit">Enviar proposta</button>
  </form>
  <h2>Minhas propostas</h2>
  ${tabela(['#', 'Tipo', 'Resumo', 'Valor', 'Status'], propostas.map((p) => [p.id, p.tipo, p.resumo, p.valor, statusTag(p.status)]))}`;
}

export function produtosOferecidos() {
  return `<h1>Produtos oferecidos</h1>
  ${tabela(['Item', 'Tipo', 'Qtd', 'Proposta'], [
    ['Ficção científica (coleção)', 'Livros', 40, '#501'],
    ['HQs variadas', 'HQs', 15, '#502'],
    ['Rock nacional', 'Vinis', 20, '#503'],
  ])}`;
}

export function negociacoes() {
  return `<h1>Negociações</h1>
  ${tabela(['Proposta', 'Contraproposta do sebo', 'Status'], [['#503 – 20 vinis', 'R$ 1.500,00', statusTag('Em negociação')]])}
  <p><a class="btn btn-sm btn-vinho" href="#/extranet/chat">Abrir chat</a></p>`;
}

export function historico() {
  return `<h1>Histórico</h1>
  ${tabela(['Data', 'Evento'], [['02/12/2026', 'Proposta #502 aceita'], ['28/11/2026', 'Proposta #501 enviada'], ['20/11/2026', 'Cadastro aprovado']])}`;
}

export function eventosPag() {
  return `<h1>Eventos</h1>
  ${tabela(['Data', 'Evento', 'Local', ''], eventos.map((e) => [e.data, e.nome, e.local, '<button class="btn btn-sm btn-borda-v" data-fake-btn>Participar</button>']))}
  <form class="form" data-fake>
    <h2>Solicitar participação do sebo em um evento</h2>
    <label>Nome do evento <input /></label>
    <label>Detalhes <textarea rows="3"></textarea></label>
    <button class="btn btn-vinho" type="submit">Enviar solicitação</button>
  </form>`;
}

export function chat() {
  return `<h1>Chat com o sebo</h1>
  <div class="chat">
    ${mensagens.map((m) => `<div class="msg ${m.de === 'Você' ? 'eu' : ''}"><small>${m.de}</small>${m.texto}</div>`).join('')}
  </div>
  <form class="form chat-form" data-fake><input placeholder="Digite sua mensagem..." aria-label="Mensagem" /><button class="btn btn-vinho" type="submit">Enviar</button></form>`;
}
