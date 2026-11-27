// Dados de EXEMPLO só pra gente ver as telas funcionando.
// Quando o banco de dados do Kauã estiver pronto, esses dados vão vir de lá.
import { paraISO, somarDias } from '../utils/datas';

const hoje = new Date();
const dia = (deslocamento) => paraISO(somarDias(hoje, deslocamento));

export const clientesIniciais = [
  {
    id: 'c1',
    nome: 'Ana Souza',
    telefone: '(19) 99999-1111',
    email: 'ana.souza@email.com',
    endereco: 'Rua das Flores, 120 - Campinas',
    observacoes: '',
  },
  {
    id: 'c2',
    nome: 'Carlos Lima',
    telefone: '(19) 98888-2222',
    email: 'carlos.lima@email.com',
    endereco: 'Av. Brasil, 500 - Campinas',
    observacoes: 'Prefere atendimento à tarde',
  },
  {
    id: 'c3',
    nome: 'Juliana Rocha',
    telefone: '(19) 97777-3333',
    email: 'juliana.rocha@email.com',
    endereco: 'Rua Barão de Jaguara, 45 - Campinas',
    observacoes: 'Tem cachorro, avisar antes de chegar',
  },
];

export const servicosIniciais = [
  {
    id: 's1',
    nome: 'Instalação de chuveiro',
    descricao: 'Instalação completa com troca de resistência',
    valor: 150,
    duracao: 60,
    observacoes: '',
  },
  {
    id: 's2',
    nome: 'Limpeza de ar-condicionado',
    descricao: 'Higienização de split até 12.000 BTUs',
    valor: 200,
    duracao: 90,
    observacoes: 'Levar escada',
  },
  {
    id: 's3',
    nome: 'Troca de tomadas',
    descricao: 'Até 5 tomadas por visita',
    valor: 120,
    duracao: 45,
    observacoes: '',
  },
];

export const agendamentosIniciais = [
  { id: 'a1', clienteId: 'c1', servicoId: 's1', data: dia(0), horario: '09:00', endereco: 'Rua das Flores, 120 - Campinas', observacoes: '', status: 'Concluído' },
  { id: 'a2', clienteId: 'c2', servicoId: 's2', data: dia(0), horario: '14:00', endereco: 'Av. Brasil, 500 - Campinas', observacoes: 'Interfone quebrado, ligar ao chegar', status: 'Em andamento' },
  { id: 'a3', clienteId: 'c3', servicoId: 's3', data: dia(0), horario: '17:30', endereco: 'Rua Barão de Jaguara, 45 - Campinas', observacoes: '', status: 'Agendado' },
  { id: 'a4', clienteId: 'c1', servicoId: 's2', data: dia(2), horario: '10:00', endereco: 'Rua das Flores, 120 - Campinas', observacoes: '', status: 'Agendado' },
  { id: 'a5', clienteId: 'c2', servicoId: 's3', data: dia(9), horario: '08:30', endereco: 'Av. Brasil, 500 - Campinas', observacoes: '', status: 'Agendado' },
  { id: 'a6', clienteId: 'c3', servicoId: 's1', data: dia(-3), horario: '11:00', endereco: 'Rua Barão de Jaguara, 45 - Campinas', observacoes: '', status: 'Cancelado' },
];
