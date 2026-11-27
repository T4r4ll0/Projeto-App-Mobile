// 7.1 Cadastro de serviço. Se abrir com um serviço escolhido,
// vira a tela de detalhes/edição (com botão de excluir).
import { useState, useLayoutEffect } from 'react';
import { View, Alert, StyleSheet } from 'react-native';
import Formulario from '../components/Formulario';
import CampoTexto from '../components/CampoTexto';
import Botao from '../components/Botao';
import { useDados } from '../context/DadosContext';

export default function CadastroServicoScreen({ route, navigation }) {
  const { buscarServico, salvarServico, excluirServico } = useDados();
  const existente = route.params?.id ? buscarServico(route.params.id) : null;

  const [nome, setNome] = useState(existente?.nome || '');
  const [descricao, setDescricao] = useState(existente?.descricao || '');
  const [valor, setValor] = useState(existente ? String(existente.valor).replace('.', ',') : '');
  const [duracao, setDuracao] = useState(existente ? String(existente.duracao) : '');
  const [observacoes, setObservacoes] = useState(existente?.observacoes || '');

  useLayoutEffect(() => {
    navigation.setOptions({ title: existente ? 'Detalhes do serviço' : 'Novo serviço' });
  }, [navigation, existente]);

  function salvar() {
    const valorNumero = Number(valor.replace(',', '.'));
    const duracaoNumero = parseInt(duracao, 10);
    if (!nome.trim()) {
      Alert.alert('Faltou o nome', 'O nome do serviço é obrigatório.');
      return;
    }
    if (!valor.trim() || Number.isNaN(valorNumero) || valorNumero < 0) {
      Alert.alert('Valor inválido', 'Digite só o número, por exemplo 150 ou 89,90.');
      return;
    }
    if (Number.isNaN(duracaoNumero) || duracaoNumero <= 0) {
      Alert.alert('Duração inválida', 'Digite a duração em minutos, por exemplo 60.');
      return;
    }
    salvarServico({
      id: existente?.id,
      nome: nome.trim(),
      descricao: descricao.trim(),
      valor: valorNumero,
      duracao: duracaoNumero,
      observacoes: observacoes.trim(),
    });
    navigation.goBack();
  }

  function excluir() {
    Alert.alert('Excluir serviço', `Excluir ${existente.nome}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirServico(existente.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <Formulario>
      <CampoTexto rotulo="Nome" placeholder="Ex: Instalação de chuveiro" value={nome} onChangeText={setNome} />
      <CampoTexto
        rotulo="Descrição"
        placeholder="O que está incluso no serviço"
        value={descricao}
        onChangeText={setDescricao}
      />
      <View style={styles.duasColunas}>
        <CampoTexto
          rotulo="Valor (R$)"
          placeholder="150,00"
          keyboardType="decimal-pad"
          value={valor}
          onChangeText={setValor}
          style={{ flex: 1 }}
        />
        <CampoTexto
          rotulo="Duração (min)"
          placeholder="60"
          keyboardType="number-pad"
          value={duracao}
          onChangeText={setDuracao}
          style={{ flex: 1 }}
        />
      </View>
      <CampoTexto
        rotulo="Observações"
        placeholder="Materiais, cuidados..."
        multiline
        value={observacoes}
        onChangeText={setObservacoes}
      />
      <Botao titulo={existente ? 'Salvar alterações' : 'Salvar serviço'} onPress={salvar} style={{ marginTop: 8 }} />
      {existente ? (
        <Botao titulo="Excluir serviço" variante="perigo" onPress={excluir} style={{ marginTop: 10 }} />
      ) : null}
    </Formulario>
  );
}

const styles = StyleSheet.create({
  duasColunas: { flexDirection: 'row', gap: 12 },
});
