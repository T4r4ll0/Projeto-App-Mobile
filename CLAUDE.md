# Projeto App Mobile – Agenda Inteligente para Prestadores de Serviços

## Sobre o projeto

Trabalho em grupo da faculdade (Análise e Desenvolvimento de Sistemas), na matéria de programação para dispositivos móveis. A entrega final é no fim do semestre.

O app ajuda prestadores de serviço (eletricista, técnico de ar-condicionado, etc.) a gerenciar clientes, serviços, agendamentos e histórico de atendimentos.

- Repositório: https://github.com/T4r4ll0/Projeto-App-Mobile
- Fluxograma das telas: `Fluxograma_Projeto_Mobile.jpeg` (na raiz)
- Divisão de tarefas e responsabilidades: `README.md` (na raiz)

## Equipe

| Integrante | Responsabilidade |
|---|---|
| Guilherme | Liderança, planejamento, GitHub, identidade visual e integração |
| Kauã | Banco de dados e backend |
| Matheus (eu, quem está usando o Claude Code) | Desenvolvimento mobile (telas) |
| Rafael | Lógica da agenda e funcionalidades principais |
| Luis | Testes, documentação e qualidade |

## Minha parte (Matheus – Desenvolvimento Mobile)

Implementar a interface e as telas do app, seguindo o padrão visual do grupo:

- Acesso: Splash Screen, Login, Cadastro do profissional
- Principal: Dashboard, menu de navegação
- Agenda: visão diária, semanal e mensal, detalhes do atendimento, novo agendamento
- Clientes: lista, cadastro, detalhes
- Serviços: lista, cadastro, detalhes

Entregáveis: telas prontas, navegação funcionando, componentes reutilizáveis, interface no padrão visual, código na branch `feature/mobile`.

### Fora da minha parte (não mexer sem eu pedir)

- Banco de dados, backend e autenticação real → Kauã
- Regras da agenda (conflito de horário, histórico automático) → Rafael
- Definição de cores, fontes e identidade visual → Guilherme
- Testes e documentação final → Luis
- Telas de Histórico, Relatórios e Configurações aparecem no fluxograma, mas ainda não têm dono definido

## Tecnologia

- React Native com Expo (SDK 57, React Native 0.86, React 19), em JavaScript (não TypeScript)
- React Navigation 7 (native-stack + bottom-tabs)
- Ícones: `@expo/vector-icons` (Ionicons)
- Teste no celular Android pelo app Expo Go
- Atenção: o grupo ainda não confirmou oficialmente essa tecnologia

## Estrutura do código (pasta `app-mobile/`)

```
app-mobile/
├── App.js                  liga tudo: SafeArea, dados, navegação
├── src/
│   ├── screens/            uma tela por arquivo
│   ├── components/         Botao, CampoTexto, Card, Chip, StatusBadge,
│   │                       CardAgendamento, BotaoFlutuante, Formulario
│   ├── navigation/         AppNavigator (pilha) e TabNavigator (abas)
│   ├── theme/theme.js      todas as cores e medidas
│   ├── context/DadosContext.js   dados do app (hook useDados)
│   ├── data/mock.js        dados de exemplo
│   └── utils/datas.js      funções de data e valor em reais
```

## Regras do código

- Tudo em português: nomes de variáveis, funções, comentários e textos da tela.
- Cores só pelo `src/theme/theme.js`. Nunca colocar cor hex direto numa tela.
- Dados só pelo `useDados()` do `DadosContext`. As telas não guardam dados próprios. Quando o backend do Kauã ficar pronto, a troca vai ser feita só no `DadosContext.js`.
- Peças que se repetem viram componente em `src/components`.
- Datas são guardadas como texto `AAAA-MM-DD`. Usar as funções de `src/utils/datas.js`.
- Cada arquivo começa com um comentário curto dizendo o que ele faz.
- Pontos que dependem de outra pessoa do grupo ficam marcados com `// TODO (Nome): ...`.
- Para instalar biblioteca nova, usar `npx expo install nome-da-lib` (não `npm install`), pra manter a versão compatível com o Expo.

## Ambiente e comandos

- Windows, terminal PowerShell dentro do VS Code.
- Os comandos do app rodam dentro da pasta `app-mobile` (o terminal tem que terminar em `app-mobile>`).
- Rodar o app: `npx expo start` (ou `npx expo start --tunnel` se o celular não conectar na rede).
- NUNCA rodar `npm audit fix --force`: quebra a compatibilidade com o Expo.
- A pasta do projeto está dentro do OneDrive, o que pode deixar o `npm install` lento.

## Git

- Trabalho na branch `feature/mobile`. Nunca commitar direto na `main`.
- `node_modules` não vai para o Git (já está no `.gitignore`).
- Uso o GitHub Desktop para commit e push.

## Situação atual

Feito:
- Todas as telas da minha parte criadas, funcionando com dados de exemplo
- O projeto compila para Android sem erro
- `npm install` já foi rodado

Pendente:
- Testar no celular pelo Expo Go
- Fazer commit e push da branch `feature/mobile` (esperando o convite de colaborador no repositório)
- Confirmar com o grupo se todos vão usar React Native com Expo
- Trocar as cores quando o Guilherme definir a identidade visual
- Conectar com o backend do Kauã quando estiver pronto
- Montar o cronograma com as datas de entrega do projeto (me ofereci para fazer isso pro grupo)

## Como me ajudar

- Sou iniciante. Explique em português, de forma simples e passo a passo.
- Antes de fazer mudanças grandes, me conte o plano e espere eu confirmar.
- Quando eu precisar rodar algum comando, mostre o comando exato para o PowerShell e diga em qual pasta rodar.
