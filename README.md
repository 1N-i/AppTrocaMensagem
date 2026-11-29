# AppTrocaMensagem

Aplicação web e mobile de chat temporário em grupo para dispositivos conectados na mesma rede Wi-Fi, funcionando de forma 100% ponto a ponto (P2P) sem necessidade de servidores próprios ou bancos de dados externos.

## Funcionalidades

- **Conexão automática pela rede local:** Identifica o IP público da rede via `api.ipify.org` para criar automaticamente uma sala compartilhada entre os dispositivos no mesmo roteador Wi-Fi.
- **Comunicação P2P via WebRTC:** Utiliza a biblioteca `trystero` (`trystero/torrent`) para descoberta de pares e troca direta de mensagens em tempo real.
- **Identificação simples:** Tela inicial onde o usuário informa apenas um nome ou apelido antes de entrar na conversa.
- **Contador de participantes online:** Atualiza automaticamente o número de usuários ativos na sala por meio dos eventos `onPeerJoin` e `onPeerLeave`.
- **Histórico efêmero sincronizado em memória:** Novos participantes recebem as mensagens anteriores diretamente dos usuários já conectados. Quando o último participante sai da sala, todo o histórico é descartado da memória.

## Tecnologias Utilizadas

- [React Native](https://reactnative.dev/) & [Expo](https://expo.dev/) (`expo ~58`)
- [React Native Web](https://necolas.github.io/react-native-web/)
- [Trystero](https://github.com/dmotz/trystero) (`^0.27.0`)
- [GitHub Pages](https://pages.github.com/) (`gh-pages`)

## Estrutura do Projeto

```text
AppTrocaMensagem/
├── App.js          # Lógica principal, gerenciamento de estado e conexão P2P (Trystero)
├── styles.js       # Estilização modularizada com StyleSheet
├── app.json        # Configurações do Expo e baseUrl para o GitHub Pages
├── package.json    # Dependências e scripts de execução/deploy
└── .gitignore      # Exclusão de node_modules, dist e arquivos locais
```

## Como Executar Localmente

1. Clone o repositório e entre na pasta do projeto:
   ```bash
   git clone https://github.com/SEU-USUARIO/AppTrocaMensagem.git
   cd AppTrocaMensagem
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

3. Inicie a versão web para testes no navegador:
   ```bash
   npm run web
   ```
   *(Para testar a troca de mensagens e o histórico P2P localmente, abra duas abas no navegador na mesma rede).*

## Deploy no GitHub Pages

1. Certifique-se de que o campo `experiments.baseUrl` no `app.json` corresponde ao nome exato do seu repositório (ex.: `"/AppTrocaMensagem"`).
2. Execute o comando de publicação:
   ```bash
   npm run deploy
   ```
3. No GitHub, acesse **Settings → Pages** do repositório, selecione a branch **`gh-pages`** e a pasta **`/ (root)`** para ativar o link HTTPS.
