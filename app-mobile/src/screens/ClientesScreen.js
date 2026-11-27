// 6. Clientes: lista com busca. Tocar num cliente abre os detalhes;
// o botão "+" cadastra um novo.
import { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../components/Card';
import CampoTexto from '../components/CampoTexto';
import BotaoFlutuante from '../components/BotaoFlutuante';
import { useDados } from '../context/DadosContext';
import { cores } from '../theme/theme';

export default function ClientesScreen({ navigation }) {
  const { clientes } = useDados();
  const [busca, setBusca] = useState('');

  const filtrados = clientes
    .filter((c) => c.nome.toLowerCase().includes(busca.trim().toLowerCase()))
    .sort((a, b) => a.nome.localeCompare(b.nome));

  return (
    <View style={styles.container}>
      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <CampoTexto placeholder="Buscar cliente pelo nome" value={busca} onChangeText={setBusca} />
        }
        renderItem={({ item }) => (
          <Card onPress={() => navigation.navigate('CadastroCliente', { id: item.id })} style={styles.item}>
            <View style={styles.inicial}>
              <Text style={styles.inicialTexto}>{item.nome.charAt(0).toUpperCase()}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text style={styles.detalhe}>{item.telefone || 'Sem telefone'}</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={cores.textoSuave} />
          </Card>
        )}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            {busca ? 'Nenhum cliente com esse nome.' : 'Nenhum cliente ainda. Toque no + para cadastrar.'}
          </Text>
        }
      />
      <BotaoFlutuante onPress={() => navigation.navigate('CadastroCliente')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  lista: { padding: 16, paddingBottom: 100 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  inicial: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: cores.primariaClara,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inicialTexto: { fontSize: 18, fontWeight: '800', color: cores.primaria },
  nome: { fontSize: 16, fontWeight: '700', color: cores.texto },
  detalhe: { fontSize: 14, color: cores.textoSuave, marginTop: 2 },
  vazio: { textAlign: 'center', color: cores.textoSuave, fontSize: 15, marginTop: 32 },
});
