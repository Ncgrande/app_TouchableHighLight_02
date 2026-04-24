import React, { useState } from "react";
import { View, Text, TouchableHighlight } from 'react-native';
import { estilos } from "../styleSheet/estilo";

function Conteudo() {
  const [enunciado, setEnunciado] = useState("Clique no Botão para trocar a cor do fundo da tela!");
  const [descricao, setDescricao] = useState("");
  const [corFundo, setCorFundo] = useState("white");

  function alteraState() {
    if (corFundo == 'white') {
      setEnunciado("A cor do fundo do Componente Conteudo foi trocada para cinza. Clique novamente para voltar ao estado inicial.");
      setDescricao("Shrek é demais");
      setCorFundo('#97d484');
    } else {
      setEnunciado("Clique no Botão para trocar a cor do fundo da tela!");
      setDescricao("");
      setCorFundo('white');
    }
  };

  return (
    <View style={[estilos.conteudo, { backgroundColor: corFundo }]}>
      <Text style={estilos.titulo}>{enunciado}</Text>
      <Text style={estilos.subtitulo}>{descricao}</Text>

      <TouchableHighlight
        onPress={alteraState}
        style={{
          backgroundColor: '#13740a',
          padding: 20,
          borderRadius: 25,
          marginTop: 20
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', textAlign: 'center' }}>
          ALTERAR ESTADO
        </Text>
      </TouchableHighlight>
    </View>
  );
}

export default Conteudo;
