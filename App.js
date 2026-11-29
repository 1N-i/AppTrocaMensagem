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
  const [mensagens, setMensagens] = useState([]);
  const [textoInput, setTextoInput] = useState('');
  const flatListRef = useRef(null);
  const enviarRedeRef = useRef(null);

  useEffect(() => {
    let salaAtual = null;
    let ativo = true;

    async function conectarSalaLocal() {
      try {
        const resposta = await fetch('https://api.ipify.org?format=json');
        const { ip } = await resposta.json();

        if (!ativo) return;

        const roomId = ip.replaceAll('.', '-');
        salaAtual = joinRoom({ appId: 'minichat-wifi-local' }, roomId);

        // ---> O CÓDIGO ENTRA AQUI (substituindo as antigas linhas 40 a 53) <---
        const acao = salaAtual.makeAction('mensagem');

        const enviarParaRede = Array.isArray(acao) ? acao[0] : acao.send;
        const aoReceberDaRede = Array.isArray(acao)
          ? acao[1]
          : (acao.onMessage || acao.get);

        enviarRedeRef.current = enviarParaRede;

        aoReceberDaRede((texto, peerId) => {
          setMensagens((prev) => [
            ...prev,
            {
              id: `${Date.now()}-${Math.random()}`,
              texto,
              remetente: 'outro',
              peerId,
            },
          ]);
        });
        // ---> FIM DA SUBSTITUIÇÃO <---

      } catch (erro) {
        console.error('Erro ao conectar na sala Wi-Fi:', erro);
      }
    }

    conectarSalaLocal();

    return () => {
      ativo = false;
      enviarRedeRef.current = null;
      if (salaAtual) {
        salaAtual.leave();
      }
    };
  }, []);

  const enviarMensagem = () => {
    if (textoInput.trim() === '') return;

    const novaMensagem = {
      id: `${Date.now()}-${Math.random()}`,
      texto: textoInput,
      remetente: 'eu',
    };

    // Envia o texto para os outros dispositivos conectados na mesma rede
    enviarRedeRef.current?.(textoInput);

    setMensagens((mensagensAnteriores) => [...mensagensAnteriores, novaMensagem]);
    setTextoInput('');
  };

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
        <Text style={styles.tituloHeader}>Amigo Virtual</Text>
        <Text style={styles.subtituloHeader}>Online</Text>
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
        />
        <TouchableOpacity style={styles.botaoEnviar} onPress={enviarMensagem}>
          <Text style={styles.textoBotaoEnviar}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}
