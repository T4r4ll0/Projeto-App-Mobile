// 5.1 Detalhes do atendimento: dados do cliente e do serviço,
// troca de status, editar e excluir.
import { View, Text, ScrollView, Alert, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import Chip from '../components/Chip';
import Botao from '../components/Botao';
import { useDados } from '../context/DadosContext';
import { cores, coresStatus } from '../theme/theme';
import { formatarData, formatarValor } from '../utils/datas';

export default function DetalhesAtendimentoScreen({ route, navigation }) {
  const { buscarAgendamento, buscarCliente, buscarServico, alterarStatus, excluirAgendamento } = useDados();
  const agendamento = buscarAgendamento(route.params?.id);

  if (!agendamento) {
    return (
      <View style={styles.container}>
        <Text style={styles.vazio}>Esse atendimento não existe mais.</Text>
      </View>
    );
  }

  const cliente = buscarCliente(agendamento.clienteId);
  const servico = buscarServico(agendamento.servicoId);

  function excluir() {
    Alert.alert('Excluir atendimento', 'Tem certeza? Isso não pode ser desfeito.', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirAgendamento(agendamento.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Card>
        <Linha icone="person-outline" rotulo="Cliente" valor={cliente ? cliente.nome : 'Cliente removido'} />
        <Linha icone="call-outline" rotulo="Telefone" valor={cliente?.telefone || '-'} />
        <Linha icone="construct-outline" rotulo="Serviço" valor={servico ? servico.nome : 'Serviço removido'} />
        <Linha
          icone="time-outline"
          rotulo="Data e horário"
          valor={`${formatarData(agendamento.data)} às ${agendamento.horario}`}
        />
        <Linha icone="location-outline" rotulo="Endereço" valor={agendamento.endereco || '-'} />
        <Linha icone="cash-outline" rotulo="Valor" valor={servico ? formatarValor(servico.valor) : '-'} />
        <Linha icone="document-text-outline" rotulo="Observações" valor={agendamento.observacoes || '-'} ultima />
      </Card>

      <Text style={styles.secao}>Status</Text>
      <View style={styles.status}>
        {Object.keys(coresStatus).map((s) => (
          <Chip
            key={s}
            texto={s}
            cor={coresStatus[s]}
            selecionado={agendamento.status === s}
            onPress={() => alterarStatus(agendamento.id, s)}
          />
        ))}
      </View>

      <Botao
        titulo="Editar atendimento"
        variante="secundario"
        onPress={() => navigation.navigate('NovoAgendamento', { id: agendamento.id })}
        style={{ marginTop: 16 }}
      />
      <Botao titulo="Excluir atendimento" variante="perigo" onPress={excluir} style={{ marginTop: 10 }} />
    </ScrollView>
  );
}

function Linha({ icone, rotulo, valor, ultima }) {
  return (
    <View style={[styles.linha, !ultima && styles.linhaBorda]}>
      <Ionicons name={icone} size={20} color={cores.primaria} style={{ marginTop: 2 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        <Text style={styles.valor}>{valor}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 16, paddingBottom: 40 },
  vazio: { textAlign: 'center', color: cores.textoSuave, fontSize: 15, marginTop: 32 },
  linha: { flexDirection: 'row', gap: 12, paddingVertical: 10 },
  linhaBorda: { borderBottomWidth: 1, borderBottomColor: cores.borda },
  rotulo: { fontSize: 13, color: cores.textoSuave },
  valor: { fontSize: 16, color: cores.texto, fontWeight: '600', marginTop: 2 },
  secao: { fontSize: 17, fontWeight: '700', color: cores.texto, marginTop: 12, marginBottom: 10 },
  status: { flexDirection: 'row', flexWrap: 'wrap' },
});
