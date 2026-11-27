// Botão redondo "+" que fica no canto de baixo da tela.
import { Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../theme/theme';

export default function BotaoFlutuante({ onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.botao, pressed && { opacity: 0.8 }]}
    >
      <Ionicons name="add" size={32} color={cores.texto} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: cores.destaque,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
});
