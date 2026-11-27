// Botãozinho de escolha (ex: Dia / Semana / Mês, escolher cliente, status).
import { Pressable, Text, StyleSheet } from 'react-native';
import { cores } from '../theme/theme';

export default function Chip({ texto, selecionado, onPress, cor = cores.primaria }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, { borderColor: cor }, selecionado && { backgroundColor: cor }]}
    >
      <Text style={[styles.texto, { color: selecionado ? cores.branco : cor }]}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginRight: 8,
    marginBottom: 8,
  },
  texto: { fontSize: 14, fontWeight: '600' },
});
