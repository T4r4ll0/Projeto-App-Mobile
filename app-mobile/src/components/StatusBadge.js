// Etiqueta colorida com o status do atendimento.
import { View, Text, StyleSheet } from 'react-native';
import { coresStatus } from '../theme/theme';

export default function StatusBadge({ status }) {
  const cor = coresStatus[status] || '#666666';
  return (
    <View style={[styles.badge, { backgroundColor: cor + '1F' }]}>
      <Text style={[styles.texto, { color: cor }]}>{status}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', borderRadius: 6, paddingVertical: 3, paddingHorizontal: 8 },
  texto: { fontSize: 12, fontWeight: '700' },
});
