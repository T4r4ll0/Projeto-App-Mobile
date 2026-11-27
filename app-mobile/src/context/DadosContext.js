// "Caixa" que guarda os dados do app e deixa todas as telas usarem.
// Por enquanto fica tudo na memória do celular (some quando fecha o app).
// Quando o Kauã terminar o backend, é AQUI que a gente troca pra salvar no banco.
import React, { createContext, useContext, useState } from 'react';
import { clientesIniciais, servicosIniciais, agendamentosIniciais } from '../data/mock';

const DadosContext = createContext(null);

const novoId = () => String(Date.now());

function salvarNaLista(lista, item) {
  if (item.id) return lista.map((atual) => (atual.id === item.id ? item : atual));
  return [...lista, { ...item, id: novoId() }];
}

export function DadosProvider({ children }) {
  const [clientes, setClientes] = useState(clientesIniciais);
  const [servicos, setServicos] = useState(servicosIniciais);
  const [agendamentos, setAgendamentos] = useState(agendamentosIniciais);

  const valor = {
    clientes,
    servicos,
    agendamentos,

    buscarCliente: (id) => clientes.find((c) => c.id === id),
    buscarServico: (id) => servicos.find((s) => s.id === id),
    buscarAgendamento: (id) => agendamentos.find((a) => a.id === id),

    salvarCliente: (cliente) => setClientes((lista) => salvarNaLista(lista, cliente)),
    excluirCliente: (id) => setClientes((lista) => lista.filter((c) => c.id !== id)),

    salvarServico: (servico) => setServicos((lista) => salvarNaLista(lista, servico)),
    excluirServico: (id) => setServicos((lista) => lista.filter((s) => s.id !== id)),

    salvarAgendamento: (agendamento) => setAgendamentos((lista) => salvarNaLista(lista, agendamento)),
    excluirAgendamento: (id) => setAgendamentos((lista) => lista.filter((a) => a.id !== id)),
    alterarStatus: (id, status) =>
      setAgendamentos((lista) => lista.map((a) => (a.id === id ? { ...a, status } : a))),
  };

  return <DadosContext.Provider value={valor}>{children}</DadosContext.Provider>;
}

export function useDados() {
  return useContext(DadosContext);
}
