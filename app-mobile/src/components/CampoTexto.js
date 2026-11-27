// Campo de digitação com o nome em cima (ex: "E-mail").
// Aceita tudo que um TextInput normal aceita (placeholder, secureTextEntry...).
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { cores, raio } from '../theme/theme';

export default function CampoTexto({ rotulo, style, ...props }) {
  return (
    <View style={[styles.container, style]}>
      {rotulo ? <Text style={styles.rotulo}>{rotulo}</Text> : null}
      <TextInput
        placeholderTextColor={cores.textoSuave}
        {...props}
        style={[styles.input, props.multiline && styles.multilinha]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 14 },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto, marginBottom: 6 },
  input: {
    backgroundColor: cores.card,
    borderWidth: 1,
    borderColor: cores.borda,
    borderRadius: raio,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: cores.texto,
  },
  multilinha: { minHeight: 90, textAlignVertical: 'top' },
});
