// Ponto de partida do app. Aqui só "liga" as peças:
// área segura da tela, dados, navegação e a barra de status.
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { DadosProvider } from './src/context/DadosContext';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
    <SafeAreaProvider>
      <DadosProvider>
        <NavigationContainer>
          <StatusBar style="light" />
          <AppNavigator />
        </NavigationContainer>
      </DadosProvider>
    </SafeAreaProvider>
  );
}
