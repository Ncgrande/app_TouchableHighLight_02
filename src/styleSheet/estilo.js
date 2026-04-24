import { StyleSheet } from "react-native";

const estilos = StyleSheet.create({
  fundo: {
    flex: 1, 
    marginTop: 30,
    alignItems: 'center', 
    justifyContent: 'space-around'
  },
  cabecalho: {
    backgroundColor: '#13740a', 
    flex: 0.4, 
    width: '60%',
    borderTopEndRadius: 25,
    borderTopStartRadius: 25,
    borderBottomLeftRadius: 25, 
    borderBottomRightRadius: 25,
    marginHorizontal: 10, 
    alignItems: 'center', 
    justifyContent: 'center'
  },
  conteudo: {
    flex: 0.5,
    justifyContent: 'space-around', 
    alignItems: 'center'
  },
  titulo: {
    fontSize: 35, 
    color: '#740a6f', 
    textAlign: 'center'
  },
  subtitulo: {
    marginVertical: 30, 
    fontSize: 30, 
    fontWeight: 'bold', 
    color: '#0a0c74'
  }
});

export { estilos };
