// 3. Cadastro do profissional: nome, e-mail, telefone, senha e confirmação.
import { useState } from 'react';
import { Text, Alert, StyleSheet } from 'react-native';
import Formulario from '../components/Formulario';
import CampoTexto from '../components/CampoTexto';
import Botao from '../components/Botao';
import { cores } from '../theme/theme';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmacao, setConfirmacao] = useState('');

  function criarConta() {
    if (!nome.trim() || !email.trim() || !telefone.trim() || !senha) {
      Alert.alert('Faltou preencher', 'Todos os campos são obrigatórios.');
      return;
    }
    if (senha.length < 6) {
      Alert.alert('Senha curta', 'A senha precisa ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmacao) {
      Alert.alert('Senhas diferentes', 'A confirmação precisa ser igual à senha.');
      return;
    }
    // TODO: quando o Kauã terminar o backend, salvar o profissional no banco aqui.
    Alert.alert('Conta criada', 'Agora é só entrar com seu e-mail e senha.', [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  }

  return (
    <Formulario>
      <Text style={styles.intro}>Preencha seus dados para começar a usar a agenda.</Text>
      <CampoTexto rotulo="Nome" placeholder="Seu nome completo" value={nome} onChangeText={setNome} />
      <CampoTexto
        rotulo="E-mail"
        placeholder="seuemail@exemplo.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <CampoTexto
        rotulo="Telefone"
        placeholder="(19) 99999-9999"
        keyboardType="phone-pad"
        value={telefone}
        onChangeText={setTelefone}
      />
      <CampoTexto rotulo="Senha" placeholder="Mínimo de 6 caracteres" secureTextEntry value={senha} onChangeText={setSenha} />
      <CampoTexto
        rotulo="Confirmação de senha"
        placeholder="Digite a senha de novo"
        secureTextEntry
        value={confirmacao}
        onChangeText={setConfirmacao}
      />
      <Botao titulo="Criar conta" onPress={criarConta} style={{ marginTop: 8 }} />
    </Formulario>
  );
}

const styles = StyleSheet.create({
  intro: { fontSize: 15, color: cores.textoSuave, marginBottom: 16 },
});
