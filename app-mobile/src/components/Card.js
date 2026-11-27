// Caixinha branca. Se receber onPress, vira clicável.
import { View, Pressable, StyleSheet } from 'react-native';
import { cores, raio } from '../theme/theme';

export default function Card({ children, onPress, style }) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [styles.card, pressed && styles.pressionado, style]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: cores.card,
    borderRadius: raio,
    borderWidth: 1,
    borderColor: cores.borda,
    padding: 14,
    marginBottom: 10,
  },
  pressionado: { backgroundColor: cores.primariaClara },
});
