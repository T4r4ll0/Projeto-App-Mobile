// "Moldura" das telas de formulário: deixa rolar a tela e
// evita que o teclado cubra os campos.
import { KeyboardAvoidingView, ScrollView, Platform, StyleSheet } from 'react-native';
import { cores } from '../theme/theme';

export default function Formulario({ children }) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: cores.fundo },
  conteudo: { padding: 16, paddingBottom: 40 },
});
