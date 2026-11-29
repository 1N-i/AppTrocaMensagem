import { styles } from 'styles.js';
import React,
  { useState,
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


useEffect(() => {
  let salaAtual = null
  let ativo = true

  async function conectarSalaLocal() {
    try {
      // 1. Busca o IP público da rede
      const resposta = await fetch('https://api.ipify.org?format=json')
      const { ip } = await resposta.json()

      // Evita conectar caso o componente já tenha sido desmontado durante o fetch
      if (!ativo) return

      // 2. Monta o roomId substituindo os pontos por hífens
      const roomId = ip.replaceAll('.', '-')

      // 3. Entra na sala do Trystero
      salaAtual = joinRoom({ appId: 'minichat-wifi-local' }, roomId)

      // 4. Cria a ação de troca de mensagens (API clássica do Trystero v0.19+)
      const [enviarParaRede, aoReceberDaRede] = salaAtual.makeAction('mensagem')

      // 5. Guarda a função de envio na ref
      enviarRedeRef.current = enviarParaRede

      // 6. Registra o listener para mensagens recebidas
      aoReceberDaRede((texto, peerId) => {
        setMensagens((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            texto,
            remetente: 'outro',
            peerId,
          },
        ])
      })
    } catch (erro) {
      console.error('Erro ao conectar na sala Wi-Fi:', erro)
    }
  }

  conectarSalaLocal()

  // Limpeza ao desmontar o componente
  return () => {
    ativo = false
    enviarRedeRef.current = null
    if (salaAtual) {
      salaAtual.leave()
    }
  }
}, [])


const [enviarParaRede, aoReceberDaRede] = room.makeAction('mensagem');

aoReceberDaRede((dados, peerID) => {
  const enviarMensagem = () => {
    if (textoInput.trim() === '') return;

    const novaMensagem = {
      id: dados.id,
      texto: dados.texto,
      remetente: 'eu', // Mensagem enviada pelo usuário local
    };

    setMensagens((mensagensAnteriores) => [...mensagensAnteriores, novaMensagem]);
    setTextoInput('');
  };
});

export default function App() {
  const [mensagens, setMensagens] = useState([]);
  const [textoInput, setTextoInput] = useState('');
  const flatListRef = useRef();

  // Função para enviar uma mensagem
  const enviarMensagem = () => {
    if (textoInput.trim() === '') return;

    const novaMensagem = {
      id: Date.now().toString(),
      texto: textoInput,
      remetente: 'eu', // Mensagem enviada pelo usuário local
    };

    setMensagens((mensagensAnteriores) => [...mensagensAnteriores, novaMensagem]);
    setTextoInput('');
  };

  // Renderização de cada bolha de mensagem individual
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
      {/* Cabeçalho do App */}
      <View style={styles.header}>
        <Text style={styles.tituloHeader}>Amigo Virtual</Text>
        <Text style={styles.subtituloHeader}>Online</Text>
      </View>


      {/* Lista de Conversas */}
      <FlatList
        ref={flatListRef}
        data={mensagens}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listaMensagens}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
        onLayout={() => flatListRef.current?.scrollToEnd({ animated: true })}
      />


      {/* Barra de Entrada de Texto */}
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
