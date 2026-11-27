// 5.2 Novo agendamento (e edição): escolher cliente e serviço,
// data, horário, endereço e observações.
import { useState, useLayoutEffect } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import Formulario from '../components/Formulario';
import CampoTexto from '../components/CampoTexto';
import Chip from '../components/Chip';
import Botao from '../components/Botao';
import { useDados } from '../context/DadosContext';
import { cores } from '../theme/theme';
import { hojeISO, formatarData, dataDigitadaParaISO, horarioValido } from '../utils/datas';

export default function NovoAgendamentoScreen({ route, navigation }) {
  const { clientes, servicos, buscarAgendamento, buscarCliente, salvarAgendamento } = useDados();
  const existente = route.params?.id ? buscarAgendamento(route.params.id) : null;

  const [clienteId, setClienteId] = useState(existente?.clienteId || null);
  const [servicoId, setServicoId] = useState(existente?.servicoId || null);
  const [data, setData] = useState(formatarData(existente?.data || hojeISO()));
  const [horario, setHorario] = useState(existente?.horario || '');
  const [endereco, setEndereco] = useState(existente?.endereco || '');
  const [observacoes, setObservacoes] = useState(existente?.observacoes || '');

  useLayoutEffect(() => {
    navigation.setOptions({ title: existente ? 'Editar agendamento' : 'Novo agendamento' });
  }, [navigation, existente]);

  function escolherCliente(id) {
    setClienteId(id);
    // Se o endereço ainda estiver vazio, já puxa o endereço do cliente
    if (!endereco.trim()) setEndereco(buscarCliente(id)?.endereco || '');
  }

  function salvar() {
    const dataISO = dataDigitadaParaISO(data);
    if (!clienteId || !servicoId) {
      Alert.alert('Faltou escolher', 'Escolha um cliente e um serviço.');
      return;
    }
    if (!dataISO) {
      Alert.alert('Data inválida', 'Digite a data no formato DD/MM/AAAA, por exemplo 25/10/2026.');
      return;
    }
    if (!horarioValido(horario)) {
      Alert.alert('Horário inválido', 'Digite o horário no formato HH:MM, por exemplo 14:30.');
      return;
    }
    // TODO (Rafael): conferir se já existe outro atendimento no mesmo horário.
    salvarAgendamento({
      id: existente?.id,
      clienteId,
      servicoId,
      data: dataISO,
      horario: horario.trim(),
      endereco: endereco.trim(),
      observacoes: observacoes.trim(),
      status: existente?.status || 'Agendado',
    });
    navigation.goBack();
  }

  return (
    <Formulario>
      <Text style={styles.rotulo}>Cliente</Text>
      <View style={styles.opcoes}>
        {clientes.map((c) => (
          <Chip key={c.id} texto={c.nome} selecionado={clienteId === c.id} onPress={() => escolherCliente(c.id)} />
        ))}
      </View>
      {clientes.length === 0 ? <Text style={styles.aviso}>Cadastre um cliente primeiro na aba Clientes.</Text> : null}

      <Text style={styles.rotulo}>Serviço</Text>
      <View style={styles.opcoes}>
        {servicos.map((s) => (
          <Chip key={s.id} texto={s.nome} selecionado={servicoId === s.id} onPress={() => setServicoId(s.id)} />
        ))}
      </View>
      {servicos.length === 0 ? <Text style={styles.aviso}>Cadastre um serviço primeiro na aba Serviços.</Text> : null}

      <View style={styles.duasColunas}>
        <CampoTexto
          rotulo="Data"
          placeholder="DD/MM/AAAA"
          keyboardType="numbers-and-punctuation"
          value={data}
          onChangeText={setData}
          style={{ flex: 1 }}
        />
        <CampoTexto
          rotulo="Horário"
          placeholder="HH:MM"
          keyboardType="numbers-and-punctuation"
          value={horario}
          onChangeText={setHorario}
          style={{ flex: 1 }}
        />
      </View>
      <CampoTexto rotulo="Endereço" placeholder="Rua, número, bairro" value={endereco} onChangeText={setEndereco} />
      <CampoTexto
        rotulo="Observações"
        placeholder="Algo importante sobre esse atendimento"
        multiline
        value={observacoes}
        onChangeText={setObservacoes}
      />

      <Botao titulo={existente ? 'Salvar alterações' : 'Salvar agendamento'} onPress={salvar} style={{ marginTop: 8 }} />
    </Formulario>
  );
}

const styles = StyleSheet.create({
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto, marginBottom: 8 },
  opcoes: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 8 },
  aviso: { fontSize: 14, color: cores.erro, marginBottom: 12 },
  duasColunas: { flexDirection: 'row', gap: 12 },
});
