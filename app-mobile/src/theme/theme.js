// Cores e medidas do app inteiro.
// Quando o Guilherme definir a identidade visual, é só trocar os valores AQUI
// que todas as telas mudam juntas.

export const cores = {
  primaria: '#14505C', // azul petróleo (cabeçalhos, botões)
  primariaClara: '#E3EEF0',
  destaque: '#F2A93B', // âmbar (botão +, horários)
  fundo: '#F4F7F7',
  card: '#FFFFFF',
  texto: '#18292D',
  textoSuave: '#5F7377',
  borda: '#D9E3E4',
  branco: '#FFFFFF',
  sucesso: '#2E8B57',
  erro: '#C2453D',
};

// Cor de cada status de atendimento
export const coresStatus = {
  Agendado: cores.primaria,
  'Em andamento': '#B9771A',
  'Concluído': cores.sucesso,
  Cancelado: cores.erro,
};

export const espaco = { p: 8, m: 16, g: 24 };
export const raio = 10;
