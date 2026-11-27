// 2. Login: e-mail, senha, entrar, recuperar senha e link pra criar conta.
import { useState } from 'react';
import { View, Text, Pressable, Alert, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import CampoTexto from '../components/CampoTexto';
import Botao from '../components/Botao';
import { cores, raio } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  function entrar() {
    if (!email.trim() || !senha) {
      Alert.alert('Faltou preencher', 'Digite seu e-mail e sua senha para entrar.');
      return;
    }
    // TODO: quando o Kauã terminar a autenticação, conferir e-mail e senha aqui.
    navigation.replace('Principal');
  }

  return (
    <SafeAreaView style={styles.fundo}>
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
          <View style={styles.topo}>
            <Ionicons name="calendar-clear-outline" size={56} color={cores.destaque} />
            <Text style={styles.titulo}>Agenda Inteligente</Text>
            <Text style={styles.subtitulo}>Entre para ver seus atendimentos</Text>
          </View>

          <View style={styles.caixa}>
            <CampoTexto
              rotulo="E-mail"
              placeholder="seuemail@exemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
            <CampoTexto
              rotulo="Senha"
              placeholder="Sua senha"
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />

            <Pressable onPress={() => Alert.alert('Recuperar senha', 'Essa função ainda vai ser criada.')}>
              <Text style={styles.link}>Esqueci minha senha</Text>
            </Pressable>

            <Botao titulo="Entrar" onPress={entrar} style={{ marginTop: 16 }} />
          </View>

          <Pressable onPress={() => navigation.navigate('Cadastro')} style={styles.rodape}>
            <Text style={styles.rodapeTexto}>
              Ainda não tem conta? <Text style={styles.rodapeLink}>Criar conta</Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: cores.primaria },
  conteudo: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  topo: { alignItems: 'center', marginBottom: 28 },
  titulo: { color: cores.branco, fontSize: 28, fontWeight: '800', marginTop: 10 },
  subtitulo: { color: cores.primariaClara, fontSize: 15, marginTop: 4 },
  caixa: { backgroundColor: cores.fundo, borderRadius: raio + 6, padding: 20 },
  link: { color: cores.primaria, fontWeight: '600', textAlign: 'right' },
  rodape: { marginTop: 24, alignItems: 'center' },
  rodapeTexto: { color: cores.primariaClara, fontSize: 15 },
  rodapeLink: { color: cores.destaque, fontWeight: '700' },
});
