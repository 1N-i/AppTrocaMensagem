import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // --- Tela de Entrada (Login simples) ---
  loginContainer: {
    flex: 1,
    backgroundColor: '#075E54',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loginCard: {
    width: '100%',
    maxWidth: 400,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  loginTitulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#075E54',
    textAlign: 'center',
    marginBottom: 8,
  },
  loginSubtitulo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  loginInput: {
    height: 46,
    backgroundColor: '#f0f0f0',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#000',
    marginBottom: 16,
  },
  loginBotao: {
    backgroundColor: '#075E54',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  loginBotaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  // --- Cabeçalho do Chat ---
  header: {
    paddingTop: 50,
    paddingBottom: 15,
    backgroundColor: '#075E54',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  tituloHeader: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  subtituloHeader: {
    color: '#dcf8c6',
    fontSize: 12,
    marginTop: 2,
  },
  // --- Lista e Balões ---
  listaMensagens: {
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
  containerMensagem: {
    marginVertical: 4,
    flexDirection: 'row',
    width: '100%',
  },
  containerMinhaMensagem: {
    justifyContent: 'flex-end',
  },
  containerOutraMensagem: {
    justifyContent: 'flex-start',
  },
  balao: {
    maxWidth: '75%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
  },
  balaoMeu: {
    backgroundColor: '#DCF8C6',
    borderTopRightRadius: 0,
  },
  balaoOutro: {
    backgroundColor: '#FFF',
    borderTopLeftRadius: 0,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
  },
  nomeAutor: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#075E54',
    marginBottom: 3,
  },
  textoMensagem: {
    fontSize: 16,
  },
  textoMeu: {
    color: '#000',
  },
  textoOutro: {
    color: '#000',
  },
  // --- Barra de Envio ---
  containerInput: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  input: {
    flex: 1,
    height: 40,
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#000',
  },
  botaoEnviar: {
    marginLeft: 10,
    backgroundColor: '#075E54',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoBotaoEnviar: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});