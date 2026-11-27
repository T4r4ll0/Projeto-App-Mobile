// 5. Agenda: visualização por dia, semana ou mês, com setinhas
// para avançar/voltar no tempo e botão "+" para novo agendamento.
import { useState } from 'react';
import { View, Text, FlatList, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Chip from '../components/Chip';
import CardAgendamento from '../components/CardAgendamento';
import BotaoFlutuante from '../components/BotaoFlutuante';
import { useDados } from '../context/DadosContext';
import { cores } from '../theme/theme';
import {
  paraISO, formatarData, somarDias, somarMeses, limitesDaSemana, dataPorExtenso, mesPorExtenso,
} from '../utils/datas';

const VISOES = ['Dia', 'Semana', 'Mês'];

export default function AgendaScreen({ navigation }) {
  const { agendamentos } = useDados();
  const [visao, setVisao] = useState('Dia');
  const [referencia, setReferencia] = useState(new Date());

  // Descobre o período que está sendo mostrado
  let inicio;
  let fim;
  let titulo;
  if (visao === 'Dia') {
    inicio = fim = paraISO(referencia);
    titulo = dataPorExtenso(referencia);
  } else if (visao === 'Semana') {
    const semana = limitesDaSemana(referencia);
    inicio = paraISO(semana.inicio);
    fim = paraISO(semana.fim);
    titulo = `${formatarData(inicio).slice(0, 5)} a ${formatarData(fim).slice(0, 5)}`;
  } else {
    const primeiroDia = new Date(referencia.getFullYear(), referencia.getMonth(), 1);
    inicio = paraISO(primeiroDia);
    fim = paraISO(somarDias(somarMeses(primeiroDia, 1), -1));
    titulo = mesPorExtenso(referencia);
  }

  const lista = agendamentos
    .filter((a) => a.data >= inicio && a.data <= fim)
    .sort((a, b) => (a.data + a.horario).localeCompare(b.data + b.horario));

  function andar(direcao) {
    if (visao === 'Dia') setReferencia(somarDias(referencia, direcao));
    else if (visao === 'Semana') setReferencia(somarDias(referencia, 7 * direcao));
    else setReferencia(somarMeses(referencia, direcao));
  }

  return (
    <View style={styles.container}>
      <View style={styles.topo}>
        <View style={styles.visoes}>
          {VISOES.map((v) => (
            <Chip key={v} texto={v} selecionado={visao === v} onPress={() => setVisao(v)} />
          ))}
          <Chip texto="Hoje" onPress={() => setReferencia(new Date())} cor={cores.textoSuave} />
        </View>

        <View style={styles.navegacao}>
          <Pressable onPress={() => andar(-1)} hitSlop={12}>
            <Ionicons name="chevron-back" size={26} color={cores.primaria} />
          </Pressable>
          <Text style={styles.periodo}>{titulo.charAt(0).toUpperCase() + titulo.slice(1)}</Text>
          <Pressable onPress={() => andar(1)} hitSlop={12}>
            <Ionicons name="chevron-forward" size={26} color={cores.primaria} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          <CardAgendamento
            agendamento={item}
            mostrarData={visao !== 'Dia'}
            onPress={() => navigation.navigate('DetalhesAtendimento', { id: item.id })}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhum atendimento nesse período. Toque no + para agendar.</Text>
        }
      />

      <BotaoFlutuante onPress={() => navigation.navigate('NovoAgendamento')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  topo: {
    backgroundColor: cores.card,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderBottomWidth: 1,
    borderBottomColor: cores.borda,
  },
  visoes: { flexDirection: 'row', flexWrap: 'wrap' },
  navegacao: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  periodo: { fontSize: 17, fontWeight: '700', color: cores.texto },
  lista: { padding: 16, paddingBottom: 100 },
  vazio: { textAlign: 'center', color: cores.textoSuave, fontSize: 15, marginTop: 32 },
});
