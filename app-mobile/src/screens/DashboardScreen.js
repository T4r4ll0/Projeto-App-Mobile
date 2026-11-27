// 4. Dashboard (tela inicial): resumo do dia, atendimentos de hoje,
// números rápidos e atalhos para as funções principais.
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CardAgendamento from '../components/CardAgendamento';
import { useDados } from '../context/DadosContext';
import { cores, raio } from '../theme/theme';
import { hojeISO, dataPorExtenso, limitesDaSemana, paraISO } from '../utils/datas';

export default function DashboardScreen({ navigation }) {
  const { agendamentos, clientes, servicos } = useDados();
  const hoje = hojeISO();

  const deHoje = agendamentos
    .filter((a) => a.data === hoje)
    .sort((a, b) => a.horario.localeCompare(b.horario));
  const concluidosHoje = deHoje.filter((a) => a.status === 'Concluído').length;

  const { inicio, fim } = limitesDaSemana(new Date());
  const daSemana = agendamentos.filter(
    (a) => a.data >= paraISO(inicio) && a.data <= paraISO(fim) && a.status !== 'Cancelado'
  ).length;

  const textoData = dataPorExtenso(new Date());

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.conteudo}>
      <Text style={styles.data}>{textoData.charAt(0).toUpperCase() + textoData.slice(1)}</Text>
      <Text style={styles.resumo}>
        {deHoje.length === 0
          ? 'Nenhum atendimento marcado para hoje.'
          : `${deHoje.length} atendimento${deHoje.length > 1 ? 's' : ''} hoje, ${concluidosHoje} concluído${concluidosHoje === 1 ? '' : 's'}.`}
      </Text>

      <View style={styles.numeros}>
        <Numero valor={daSemana} legenda="Nesta semana" />
        <Numero valor={clientes.length} legenda="Clientes" />
        <Numero valor={servicos.length} legenda="Serviços" />
      </View>

      <Text style={styles.secao}>Atendimentos de hoje</Text>
      {deHoje.length === 0 ? (
        <Text style={styles.vazio}>Sua agenda de hoje está livre. Toque em "Agendar" para marcar um atendimento.</Text>
      ) : (
        deHoje.map((a) => (
          <CardAgendamento
            key={a.id}
            agendamento={a}
            onPress={() => navigation.navigate('DetalhesAtendimento', { id: a.id })}
          />
        ))
      )}

      <Text style={styles.secao}>Acesso rápido</Text>
      <View style={styles.atalhos}>
        <Atalho icone="calendar-outline" texto="Agendar" onPress={() => navigation.navigate('NovoAgendamento')} />
        <Atalho icone="person-outline" texto="Novo cliente" onPress={() => navigation.navigate('CadastroCliente')} />
        <Atalho icone="construct-outline" texto="Novo serviço" onPress={() => navigation.navigate('CadastroServico')} />
      </View>
    </ScrollView>
  );
}

function Numero({ valor, legenda }) {
  return (
    <View style={styles.numero}>
      <Text style={styles.numeroValor}>{valor}</Text>
      <Text style={styles.numeroLegenda}>{legenda}</Text>
    </View>
  );
}

function Atalho({ icone, texto, onPress }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.atalho, pressed && { opacity: 0.7 }]}>
      <Ionicons name={icone} size={26} color={cores.primaria} />
      <Text style={styles.atalhoTexto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 16, paddingBottom: 32 },
  data: { fontSize: 15, color: cores.textoSuave },
  resumo: { fontSize: 22, fontWeight: '800', color: cores.texto, marginTop: 4, marginBottom: 16 },
  numeros: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  numero: {
    flex: 1,
    backgroundColor: cores.primaria,
    borderRadius: raio,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  numeroValor: { fontSize: 24, fontWeight: '800', color: cores.branco },
  numeroLegenda: { fontSize: 13, color: cores.primariaClara },
  secao: { fontSize: 17, fontWeight: '700', color: cores.texto, marginTop: 20, marginBottom: 10 },
  vazio: { fontSize: 15, color: cores.textoSuave },
  atalhos: { flexDirection: 'row', gap: 10 },
  atalho: {
    flex: 1,
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raio,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 6,
  },
  atalhoTexto: { fontSize: 13, fontWeight: '600', color: cores.texto },
});
