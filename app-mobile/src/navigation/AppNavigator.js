// Mapa de todas as telas do app (segue o fluxograma do grupo).
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import CadastroScreen from '../screens/CadastroScreen';
import DetalhesAtendimentoScreen from '../screens/DetalhesAtendimentoScreen';
import NovoAgendamentoScreen from '../screens/NovoAgendamentoScreen';
import CadastroClienteScreen from '../screens/CadastroClienteScreen';
import CadastroServicoScreen from '../screens/CadastroServicoScreen';
import { cores } from '../theme/theme';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Splash"
      screenOptions={{
        headerStyle: { backgroundColor: cores.primaria },
        headerTintColor: cores.branco,
        contentStyle: { backgroundColor: cores.fundo },
      }}
    >
      <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Stack.Screen name="Cadastro" component={CadastroScreen} options={{ title: 'Criar conta' }} />
      <Stack.Screen name="Principal" component={TabNavigator} options={{ headerShown: false }} />
      <Stack.Screen name="DetalhesAtendimento" component={DetalhesAtendimentoScreen} options={{ title: 'Detalhes do atendimento' }} />
      <Stack.Screen name="NovoAgendamento" component={NovoAgendamentoScreen} options={{ title: 'Novo agendamento' }} />
      <Stack.Screen name="CadastroCliente" component={CadastroClienteScreen} options={{ title: 'Cliente' }} />
      <Stack.Screen name="CadastroServico" component={CadastroServicoScreen} options={{ title: 'Serviço' }} />
    </Stack.Navigator>
  );
}
