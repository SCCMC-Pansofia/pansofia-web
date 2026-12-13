// Dados fictícios (demonstrativos) – baseados nos protótipos do relatório.
// As imagens ficam em /public/img e foram extraídas dos protótipos de interface.
export const TIPOS = {
  livros: { nome: 'Livros' },
  hqs: { nome: 'Quadrinhos' },
  vinis: { nome: 'Vinil' },
  cds: { nome: 'CDs' },
};

const d = 'Edição conservada, com vídeo de evidência do estado físico (frente, costas, lateral e interior).';
export const produtos = [
  { id: 1, tipo: 'livros', titulo: 'O Estóico Moderno', autor: 'Marco Aurélio, Ed. Rev.', genero: 'Filosofia', preco: 42, estado: 'Novo', badge: 'Novo', img: 'livro-estoico', formato: 'Capa Dura', qtd: 4, ano: 2019, isbn: '978-85-00-00001-1', desc: d },
  { id: 2, tipo: 'livros', titulo: 'Vazio & Estrutura', autor: 'Arquivo Kengo Kuma', genero: 'Arte', preco: 85, estado: 'Excelente', badge: '', img: 'livro-vazio', formato: 'Capa Comum', qtd: 2, ano: 2015, isbn: '978-85-00-00002-8', desc: d },
  { id: 3, tipo: 'livros', titulo: 'Cartografia Antiga', autor: 'Dr. Eleanor Vance', genero: 'História', preco: 210, estado: 'Bom', badge: 'Raridade', img: 'livro-mapa', formato: 'Edição Limitada', qtd: 1, ano: 1958, isbn: 'Sem ISBN (pré-1965)', desc: d },
  { id: 4, tipo: 'livros', titulo: 'O Eco do Silêncio', autor: 'Clara H. Sterling', genero: 'Ficção', preco: 28, estado: 'Bom', badge: '', img: 'livro-eco', formato: 'Capa Comum', qtd: 5, ano: 2008, isbn: '978-85-00-00004-2', desc: d },
  { id: 5, tipo: 'hqs', titulo: 'Noir Metropolitano', autor: 'Série de Graphic Novels', genero: 'Ficção', preco: 115, estado: 'Excelente', badge: 'Limitado', img: 'hq-noir', formato: 'Capa Dura', qtd: 2, ano: 2017, isbn: '978-85-00-00005-9', desc: d },
  { id: 6, tipo: 'livros', titulo: "The Architect's Monograph", autor: 'Julian V. Sterling', genero: 'Arte', preco: 185, precoAntigo: 240, estado: 'Excelente', badge: 'Edição Limitada', img: 'livro-folhas', formato: 'Capa Dura, Revestido em Linho', qtd: 1, ano: 1982, isbn: '978-3-16-148410-0', desc: 'Uma jornada visual exaustiva pelo movimento brutalista do norte da Europa. Este volume curado apresenta plantas inéditas, amostras de papel tátil e fotografia de alta fidelidade que captura a interseção crua entre o concreto e a luz natural.' },
  { id: 7, tipo: 'livros', titulo: 'The Silent Patient', autor: 'Alex Michaelides', genero: 'Ficção', preco: 145, estado: 'Excelente', badge: 'Assinado', img: 'livro-paciente', formato: 'Capa Dura', qtd: 1, ano: 2019, isbn: '978-1-250-30169-7', desc: d },
  { id: 8, tipo: 'vinis', titulo: 'Kind of Blue', autor: 'Miles Davis', genero: 'Jazz', preco: 180, estado: 'Excelente', badge: '', img: 'vinil-kindofblue', formato: 'LP 12"', qtd: 1, ano: 1959, isbn: '—', desc: d },
  { id: 9, tipo: 'livros', titulo: '1984: Edição Esp.', autor: 'George Orwell', genero: 'Ficção', preco: 115, estado: 'Bom', badge: 'Reposição', img: 'livro-1984', formato: 'Edição Limitada', qtd: 3, ano: 1949, isbn: '978-85-00-00009-7', desc: d },
  { id: 10, tipo: 'cds', titulo: 'Complete Nocturnes', autor: 'Chopin', genero: 'Clássica', preco: 235, estado: 'Excelente', badge: '', img: 'cd-nocturnes', formato: 'CD Duplo', qtd: 1, ano: 1998, isbn: '—', desc: d },
  { id: 11, tipo: 'hqs', titulo: 'Night City Noir', autor: 'Elena Vance', genero: 'Ficção', preco: 165, estado: 'Novo', badge: '', img: 'hq-nightcity', formato: 'Capa Dura', qtd: 2, ano: 2021, isbn: '978-85-00-00011-0', desc: d },
];
export const maisVendidos = [7, 8, 9, 10, 11];

export const categorias = [
  { k: 'livros', nome: 'Livros', img: 'cat-livros' },
  { k: 'hqs', nome: 'Quadrinhos', img: 'cat-hqs' },
  { k: 'vinis', nome: 'Vinil', img: 'cat-vinis' },
  { k: 'cds', nome: 'CDs', img: 'cat-cds' },
];

export const autores = [
  { nome: 'Machado de Assis', estilo: 'Realismo', img: 'autor-machado' },
  { nome: 'Clarice Lispector', estilo: 'Introspecção', img: 'autor-clarice' },
  { nome: 'Guimarães Rosa', estilo: 'Regionalismo', img: 'autor-guimaraes' },
  { nome: 'Jorge Amado', estilo: 'Modernismo', img: 'autor-jorge' },
  { nome: 'Cecília Meireles', estilo: 'Simbolismo', img: 'autor-cecilia' },
];

export const criticas = [
  { obra: 'Poema Sujo', autor: 'Ferreira Gullar', frase: 'Uma obra primal na linguagem que redefine a experiência brasileira através do verso.', fonte: 'Caderno de Literatura, 1976' },
  { obra: 'O Alienista', autor: 'Machado de Assis', frase: 'Uma sátira mordaz que permanece atual em sua análise psicológica da sociedade.', fonte: 'Jornal das Letras' },
  { obra: 'Os Sertões', autor: 'Euclides da Cunha', frase: 'O retrato visceral de uma nação em conflito consigo mesma e sua terra.', fonte: 'Crítica Literária Moderna' },
  { obra: 'Terra Arada', autor: 'Autor Contemporâneo', frase: 'Um novo clássico que se alimenta da realidade da terra com maestria.', fonte: 'Revista Cultura' },
];

export const avaliacoes = [
  { id: 1, cliente: 'Lucas Oliveira', produto: 'Kind of Blue', nota: 5, texto: 'O vídeo mostrou cada detalhe do vinil e ele chegou exatamente como esperado. A entrega demorou um pouco, mas o produto valeu a espera.', resposta: '', tag: 'Reclamação leve' },
  { id: 2, cliente: 'Marina Souza', produto: 'Cartografia Antiga', nota: 5, texto: 'Retirei na loja no centro de Santos, tudo muito rápido e o livro estava como no vídeo.', resposta: 'Obrigado, Marina! Volte sempre.', tag: 'Elogio' },
  { id: 3, cliente: 'Carlos Eduardo', produto: 'O Eco do Silêncio', nota: 4, texto: 'Livro em bom estado, só a capa um pouco desgastada, como descrito.', resposta: '', tag: 'Neutra' },
];

export const pedidos = [
  { id: 1001, cliente: 'Marina Souza', total: 210, entrega: 'Retirada', status: 'Concluído' },
  { id: 1002, cliente: 'Carlos Eduardo', total: 28, entrega: 'Envio', status: 'Em separação' },
  { id: 1003, cliente: 'Lucas Oliveira', total: 180, entrega: 'Envio', status: 'Aguardando pagamento' },
];

export const equipe = [
  { nome: 'Aurélio Mendes', email: 'aurelio.mendes@sebopansofia.com.br', cargo: 'Administrador', nivel: 'Total', status: 'Ativo' },
  { nome: 'Clara Buarque', email: 'clara.buarque@sebopansofia.com.br', cargo: 'Livrista', nivel: 'Restrito', status: 'Ativo' },
  { nome: 'Helena Fonseca', email: 'helena.fonseca@sebopansofia.com.br', cargo: 'Atendimento', nivel: 'Edição', status: 'Pendente' },
  { nome: 'Ricardo Dias', email: 'ricardo.admin@sebopansofia.com.br', cargo: 'Administrador', nivel: 'Total', status: 'Ativo' },
];
export const PERMISSOES = ['Estoque', 'Pedidos', 'Avaliações', 'Equipe', 'Configurações'];
export const permissoesPorPessoa = {
  'Aurélio Mendes': PERMISSOES, 'Clara Buarque': ['Estoque'], 'Helena Fonseca': ['Pedidos', 'Avaliações'], 'Ricardo Dias': PERMISSOES,
};

export const propostas = [
  { id: 501, tipo: 'Venda', resumo: 'Coleção de 40 livros de ficção científica', valor: 'R$ 600,00', status: 'Em análise' },
  { id: 502, tipo: 'Doação', resumo: '15 HQs variadas', valor: '—', status: 'Aceita' },
  { id: 503, tipo: 'Venda', resumo: '20 vinis de rock nacional', valor: 'R$ 1.800,00', status: 'Em negociação' },
];
export const eventos = [
  { data: '20/12/2026', nome: 'Feira de Troca de Livros – Santos', local: 'Praça da República' },
  { data: '15/01/2027', nome: 'Noite de Vinis', local: 'Sebo Pansofia' },
  { data: '10/02/2027', nome: 'Lançamento: Poesias do Porto', local: 'Biblioteca Municipal' },
];
export const mensagens = [
  { de: 'Pansofia', texto: 'Olá! Recebemos sua proposta de 20 vinis. Pode enviar as fotos do estado?' },
  { de: 'Você', texto: 'Claro! Envio ainda hoje.' },
  { de: 'Pansofia', texto: 'Perfeito, obrigado.' },
];

export const img = (n) => `./img/${n}.jpg`;
export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
