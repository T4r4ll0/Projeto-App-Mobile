// 7. Serviços: lista com busca. Tocar num serviço abre os detalhes;
// o botão "+" cadastra um novo.
import { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Card from '../components/Card';
import CampoTexto from '../components/CampoTexto';
import BotaoFlutuante from '../components/BotaoFlutuante';
import { useDados } from '../context/DadosContext';
import { cores } from '../theme/theme';
import { formatarValor } from '../utils/datas';

export default function ServicosScreen({ navigation }) {
  const { servicos } = useDados();
  const [busca, setBusca] = useState('');

  const filtrados = servicos
    .filter((s) => s.nome.toLowerCase().includes(busca.trim().toLowerCase()))
    .sort((a, b) => a.nome.localeCompare(b.nome));

  return (
    <View style={styles.container}>
      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <CampoTexto placeholder="Buscar serviço pelo nome" value={busca} onChangeText={setBusca} />
        }
        renderItem={({ item }) => (
          <Card onPress={() => navigation.navigate('CadastroServico', { id: item.id })}>
            <View style={styles.linha}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.valor}>{formatarValor(item.valor)}</Text>
            </View>
            {item.descricao ? <Text style={styles.descricao}>{item.descricao}</Text> : null}
            <Text style={styles.duracao}>Duração estimada: {item.duracao} min</Text>
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            {busca ? 'Nenhum serviço com esse nome.' : 'Nenhum serviço ainda. Toque no + para cadastrar.'}
          </Text>
        }
      />
      <BotaoFlutuante onPress={() => navigation.navigate('CadastroServico')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  lista: { padding: 16, paddingBottom: 100 },
  linha: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  nome: { flex: 1, fontSize: 16, fontWeight: '700', color: cores.texto },
  valor: { fontSize: 16, fontWeight: '800', color: cores.primaria },
  descricao: { fontSize: 14, color: cores.textoSuave, marginTop: 4 },
  duracao: { fontSize: 13, color: cores.textoSuave, marginTop: 6 },
  vazio: { textAlign: 'center', color: cores.textoSuave, fontSize: 15, marginTop: 32 },
});
