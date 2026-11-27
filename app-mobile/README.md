# App Mobile - Agenda Inteligente

Telas do aplicativo feitas em React Native com Expo.

## Como rodar

1. Instale o [Node.js](https://nodejs.org) (versão LTS).
2. No celular, instale o app **Expo Go** (Play Store).
3. No terminal, dentro desta pasta:

```
npm install
npx expo start
```

4. Abra o Expo Go no celular e escaneie o QR code que aparecer no terminal.
   (Celular e computador precisam estar no mesmo Wi-Fi. Se não funcionar, use `npx expo start --tunnel`.)

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `src/screens` | As telas do app (uma por arquivo) |
| `src/components` | Peças reutilizáveis (botão, campo de texto, card...) |
| `src/navigation` | Mapa das telas e menu de abas |
| `src/theme/theme.js` | Cores do app (trocar aqui quando a identidade visual estiver pronta) |
| `src/context/DadosContext.js` | Onde os dados ficam (trocar aqui quando o banco de dados estiver pronto) |
| `src/data/mock.js` | Dados de exemplo para testar |

## Telas prontas

Splash, Login, Cadastro, Dashboard, menu de abas, Agenda (dia/semana/mês), Detalhes do atendimento, Novo agendamento, Clientes, Cadastro/Detalhes de cliente, Serviços e Cadastro/Detalhes de serviço.

Os dados ainda ficam só na memória (somem ao fechar o app) até o backend ficar pronto.
