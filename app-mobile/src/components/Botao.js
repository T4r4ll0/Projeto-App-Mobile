// Botão padrão do app. Variantes: "primario", "secundario" e "perigo".
import { Pressable, Text, StyleSheet } from 'react-native';
import { cores, raio } from '../theme/theme';

export default function Botao({ titulo, onPress, variante = 'primario', style }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.botao,
        styles[variante],
        pressed && styles.pressionado,
        style,
      ]}
    >
      <Text style={[styles.texto, variante === 'secundario' && styles.textoSecundario]}>
        {titulo}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: raio,
    alignItems: 'center',
  },
  primario: { backgroundColor: cores.primaria },
  secundario: { backgroundColor: cores.card, borderWidth: 1.5, borderColor: cores.primaria },
  perigo: { backgroundColor: cores.erro },
  pressionado: { opacity: 0.75 },
  texto: { color: cores.branco, fontSize: 16, fontWeight: '600' },
  textoSecundario: { color: cores.primaria },
});
