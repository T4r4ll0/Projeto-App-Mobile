// Item da agenda: horário grande do lado esquerdo e os dados do lado direito.
// Usado no Dashboard e na tela de Agenda.
import { View, Text, StyleSheet } from 'react-native';
import Card from './Card';
import StatusBadge from './StatusBadge';
import { useDados } from '../context/DadosContext';
import { cores } from '../theme/theme';
import { formatarData } from '../utils/datas';

export default function CardAgendamento({ agendamento, onPress, mostrarData = false }) {
  const { buscarCliente, buscarServico } = useDados();
  const cliente = buscarCliente(agendamento.clienteId);
  const servico = buscarServico(agendamento.servicoId);
  const cancelado = agendamento.status === 'Cancelado';

  return (
    <Card onPress={onPress} style={styles.card}>
      <View style={styles.colunaHora}>
        <Text style={[styles.hora, cancelado && styles.riscado]}>{agendamento.horario}</Text>
        {mostrarData ? <Text style={styles.data}>{formatarData(agendamento.data).slice(0, 5)}</Text> : null}
      </View>
      <View style={styles.linhaVertical} />
      <View style={styles.info}>
        <Text style={styles.cliente} numberOfLines={1}>
          {cliente ? cliente.nome : 'Cliente removido'}
        </Text>
        <Text style={styles.servico} numberOfLines={1}>
          {servico ? servico.nome : 'Serviço removido'}
        </Text>
        <StatusBadge status={agendamento.status} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center' },
  colunaHora: { width: 64, alignItems: 'center' },
  hora: { fontSize: 20, fontWeight: '800', color: cores.primaria },
  riscado: { textDecorationLine: 'line-through', color: cores.textoSuave },
  data: { fontSize: 12, color: cores.textoSuave, marginTop: 2 },
  linhaVertical: {
    width: 3,
    alignSelf: 'stretch',
    backgroundColor: cores.destaque,
    borderRadius: 2,
    marginHorizontal: 12,
  },
  info: { flex: 1, gap: 4 },
  cliente: { fontSize: 16, fontWeight: '700', color: cores.texto },
  servico: { fontSize: 14, color: cores.textoSuave },
});
