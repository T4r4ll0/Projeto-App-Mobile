// 1. Splash Screen: mostra o logo por 1,5 segundo e vai pro Login.
import { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { cores } from '../theme/theme';

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    const timer = setTimeout(() => navigation.replace('Login'), 1500);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Ionicons name="calendar-clear-outline" size={84} color={cores.destaque} />
      <Text style={styles.titulo}>Agenda Inteligente</Text>
      <Text style={styles.subtitulo}>para prestadores de serviços</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: cores.primaria,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: { color: cores.branco, fontSize: 30, fontWeight: '800', marginTop: 16 },
  subtitulo: { color: cores.primariaClara, fontSize: 16, marginTop: 4 },
});
