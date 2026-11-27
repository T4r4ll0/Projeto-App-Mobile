// Funções de ajuda para datas e valores.
// As datas ficam guardadas no formato "AAAA-MM-DD" (ex: 2026-10-02).

const nomesMeses = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

const nomesDias = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

// Date -> "2026-10-02"
export function paraISO(data) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, '0');
  const dia = String(data.getDate()).padStart(2, '0');
  return `${ano}-${mes}-${dia}`;
}

// "2026-10-02" -> Date
export function deISO(texto) {
  const [ano, mes, dia] = texto.split('-').map(Number);
  return new Date(ano, mes - 1, dia);
}

// "2026-10-02" -> "02/10/2026"
export function formatarData(texto) {
  const [ano, mes, dia] = texto.split('-');
  return `${dia}/${mes}/${ano}`;
}

// "02/10/2026" -> "2026-10-02" (ou null se estiver errado)
export function dataDigitadaParaISO(texto) {
  const partes = texto.trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!partes) return null;
  const [, dia, mes, ano] = partes;
  const data = new Date(Number(ano), Number(mes) - 1, Number(dia));
  if (data.getDate() !== Number(dia) || data.getMonth() !== Number(mes) - 1) return null;
  return `${ano}-${mes}-${dia}`;
}

export function horarioValido(texto) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(texto.trim());
}

export function hojeISO() {
  return paraISO(new Date());
}

export function somarDias(data, dias) {
  const nova = new Date(data);
  nova.setDate(nova.getDate() + dias);
  return nova;
}

export function somarMeses(data, meses) {
  return new Date(data.getFullYear(), data.getMonth() + meses, 1);
}

// Domingo e sábado da semana da data
export function limitesDaSemana(data) {
  const inicio = somarDias(data, -data.getDay());
  return { inicio, fim: somarDias(inicio, 6) };
}

// "sexta, 2 de outubro"
export function dataPorExtenso(data) {
  return `${nomesDias[data.getDay()]}, ${data.getDate()} de ${nomesMeses[data.getMonth()]}`;
}

// "outubro de 2026"
export function mesPorExtenso(data) {
  return `${nomesMeses[data.getMonth()]} de ${data.getFullYear()}`;
}

// 150 -> "R$ 150,00"
export function formatarValor(valor) {
  return 'R$ ' + Number(valor || 0).toFixed(2).replace('.', ',');
}
