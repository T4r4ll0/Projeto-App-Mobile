// 6.1 Cadastro de cliente. Se abrir com um cliente escolhido,
// vira a tela de detalhes/edição (com botão de excluir).
import { useState, useLayoutEffect } from 'react';
import { Alert } from 'react-native';
import Formulario from '../components/Formulario';
import CampoTexto from '../components/CampoTexto';
import Botao from '../components/Botao';
import { useDados } from '../context/DadosContext';

export default function CadastroClienteScreen({ route, navigation }) {
  const { buscarCliente, salvarCliente, excluirCliente } = useDados();
  const existente = route.params?.id ? buscarCliente(route.params.id) : null;

  const [nome, setNome] = useState(existente?.nome || '');
  const [telefone, setTelefone] = useState(existente?.telefone || '');
  const [email, setEmail] = useState(existente?.email || '');
  const [endereco, setEndereco] = useState(existente?.endereco || '');
  const [observacoes, setObservacoes] = useState(existente?.observacoes || '');

  useLayoutEffect(() => {
    navigation.setOptions({ title: existente ? 'Detalhes do cliente' : 'Novo cliente' });
  }, [navigation, existente]);

  function salvar() {
    if (!nome.trim()) {
      Alert.alert('Faltou o nome', 'O nome do cliente é obrigatório.');
      return;
    }
    salvarCliente({
      id: existente?.id,
      nome: nome.trim(),
      telefone: telefone.trim(),
      email: email.trim(),
      endereco: endereco.trim(),
      observacoes: observacoes.trim(),
    });
    navigation.goBack();
  }

  function excluir() {
    Alert.alert('Excluir cliente', `Excluir ${existente.nome}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: () => {
          excluirCliente(existente.id);
          navigation.goBack();
        },
      },
    ]);
  }

  return (
    <Formulario>
      <CampoTexto rotulo="Nome" placeholder="Nome do cliente" value={nome} onChangeText={setNome} />
      <CampoTexto
        rotulo="Telefone"
        placeholder="(19) 99999-9999"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />
      <CampoTexto
        rotulo="E-mail"
        placeholder="cliente@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <CampoTexto rotulo="Endereço" placeholder="Rua, número, bairro" value={endereco} onChangeText={setEndereco} />
      <CampoTexto
        rotulo="Observações"
        placeholder="Preferências, avisos..."
        multiline
        value={observacoes}
        onChangeText={setObservacoes}
      />
      <Botao titulo={existente ? 'Salvar alterações' : 'Salvar cliente'} onPress={salvar} style={{ marginTop: 8 }} />
      {existente ? (
        <Botao titulo="Excluir cliente" variante="perigo" onPress={excluir} style={{ marginTop: 10 }} />
      ) : null}
    </Formulario>
  );
}
