import React, {
  useState,
  useRef,
  useEffect
} from 'react';

import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

import { joinRoom } from 'trystero';
import { styles } from './styles';

export default function App() {
  const [nomeInput, setNomeInput] = useState('');
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [onlineCount, setOnlineCount] = useState(1);
  const [mensagens, setMensagens] = useState([]);
  const [textoInput, setTextoInput] = useState('');

  const flatListRef = useRef(null);
  const enviarRedeRef = useRef(null);
  const mensagensRef = useRef([]);

  // Mantém a ref sempre sincronizada com o histórico atual em memória
  useEffect(() => {
    mensagensRef.current = mensagens;
  }, [mensagens]);

  useEffect(() => {
    // Só conecta na rede Wi-Fi após o usuário definir o nome
    if (!nomeUsuario) return;

    let salaAtual = null;
    let ativo = true;

    async function conectarSalaLocal() {
      try {
        const resposta = await fetch('https://api.ipify.org?format=json');
        const { ip } = await resposta.json();

        if (!ativo) return;

        const roomId = ip.replaceAll('.', '-');
        salaAtual = joinRoom({ appId: 'minichat-wifi-local' }, roomId);

        // 1. Ação para mensagens novas
        const acaoMsg = salaAtual.makeAction('mensagem');
        const enviarParaRede = Array.isArray(acaoMsg) ? acaoMsg[0] : acaoMsg.send;
        const aoReceberDaRede = Array.isArray(acaoMsg)
          ? acaoMsg[1]
          : (acaoMsg.onMessage || acaoMsg.get);

        enviarRedeRef.current = enviarParaRede;

        aoReceberDaRede((dados, peerId) => {
          setMensagens((prev) => {
            if (prev.some((m) => m.id === dados.id)) return prev;
            return [
              ...prev,
              {
                id: dados.id,
                texto: dados.texto,
                autor: dados.autor,
                remetente: 'outro',
                peerId,
              },
            ];
          });
        });

        // 2. Ação para sincronizar histórico com quem acabou de entrar
        const acaoHist = salaAtual.makeAction('historico');
        const enviarHistorico = Array.isArray(acaoHist) ? acaoHist[0] : acaoHist.send;
        const aoReceberHistorico = Array.isArray(acaoHist)
          ? acaoHist[1]
          : (acaoHist.onMessage || acaoHist.get);

        aoReceberHistorico((listaAntiga) => {
          if (!Array.isArray(listaAntiga) || listaAntiga.length === 0) return;
          setMensagens((prev) => {
            const idsExistentes = new Set(prev.map((m) => m.id));
            const novas = listaAntiga
              .filter((m) => !idsExistentes.has(m.id))
              .map((m) => ({
                ...m,
                remetente: m.autor === nomeUsuario ? 'eu' : 'outro',
              }));
            return [...novas, ...prev];
          });
        });

        // 3. Eventos de entrada e saída de peers (contador + envio do histórico)
        salaAtual.onPeerJoin((peerId) => {
          setOnlineCount((prev) => prev + 1);
          if (mensagensRef.current.length > 0) {
            enviarHistorico(mensagensRef.current, peerId);
          }
        });

        salaAtual.onPeerLeave(() => {
          setOnlineCount((prev) => Math.max(1, prev - 1));
        });
      } catch (erro) {
        console.error('Erro ao conectar na sala Wi-Fi:', erro);
      }
    }

    conectarSalaLocal();

    return () => {
      ativo = false;
      enviarRedeRef.current = null;
      setOnlineCount(1);
      if (salaAtual) {
        salaAtual.leave();
      }
    };
  }, [nomeUsuario]);

  const confirmarNome = () => {
    const limpo = nomeInput.trim();
    if (!limpo) return;
    setNomeUsuario(limpo);
  };

  const enviarMensagem = () => {
    if (textoInput.trim() === '') return;

    const idMensagem = `${Date.now()}-${Math.random()}`;
    const novaMensagem = {
      id: idMensagem,
      texto: textoInput,
      autor: nomeUsuario,
      remetente: 'eu',
    };

    // Envia objeto com id, texto e nome de quem enviou
    enviarRedeRef.current?.({
      id: idMensagem,
      texto: textoInput,
      autor: nomeUsuario,
    });

    setMensagens((mensagensAnteriores) => [...mensagensAnteriores, novaMensagem]);
    setTextoInput('');
  };

  // Tela inicial de identificação antes de entrar no chat
  if (!nomeUsuario) {
    return (
      <KeyboardAvoidingView
        style={styles.loginContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={styles.loginCard}>
          <Text style={styles.loginTitulo}>Chat da Rede Local</Text>
          <Text style={styles.loginSubtitulo}>
            Digite um nome para entrar na sala deste Wi-Fi
          </Text>
          <TextInput
            style={styles.loginInput}
            placeholder="Seu nome ou apelido..."
            placeholderTextColor="#888"
            value={nomeInput}
            onChangeText={setNomeInput}
            onSubmitEditing={confirmarNome}
            autoFocus
          />
          <TouchableOpacity style={styles.loginBotao} onPress={confirmarNome}>
            <Text style={styles.loginBotaoTexto}>Entrar no Chat</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }

  const renderItem = ({ item }) => {
    const ehMinhaMensagem = item.remetente === 'eu';
    return (
      <View style={[
        styles.containerMensagem,
        ehMinhaMensagem ? styles.containerMinhaMensagem : styles.containerOutraMensagem
      ]}>
        <View style={[
          styles.balao,
          ehMinhaMensagem ? styles.balaoMeu : styles.balaoOutro
        ]}>
          {!ehMinhaMensagem && (
            <Text style={styles.nomeAutor}>{item.autor || 'Anônimo'}</Text>
          )}
          <Text style={[styles.textoMensagem, ehMinhaMensagem ? styles.textoMeu : styles.textoOutro]}>
            {item.texto}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.header}>
        <Text style={styles.tituloHeader}>Chat Wi-Fi ({nomeUsuario})</Text>
        <Text style={styles.subtituloHeader}>
          {onlineCount === 1 ? '1 pessoa online' : `${onlineCount} pessoas online`}
        </Text>
      </View>

      <FlatList
        ref={flatListRef}
        data={mensagens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaMensagens}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />

      <View style={styles.containerInput}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma mensagem..."
          placeholderTextColor="#888"
          value={textoInput}
          onChangeText={setTextoInput}
          onSubmitEditing={enviarMensagem}
        />
        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarMensagem}>
          <Text style={styles.textoBotaoEnviar}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}