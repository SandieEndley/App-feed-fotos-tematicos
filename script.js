import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  StyleSheet,
  SafeAreaView
} from "react-native";

import * as ImagePicker from "expo-image-picker";

export default function App() {

  const [nome, setNome] = useState("");
  const [imagem, setImagem] = useState(null);
  const [posts, setPosts] = useState([]);

  async function abrirCamera() {

    const permissao =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permissao.granted) {
      alert("Permissão negada");
      return;
    }

    const resultado =
      await ImagePicker.launchCameraAsync({
        quality: 1
      });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  }

  function publicarPost() {

    if (!nome.trim()) {
      alert("Digite seu nome");
      return;
    }

    if (!imagem) {
      alert("Capture uma foto");
      return;
    }

    const novoPost = {
      id: Date.now().toString(),
      nome,
      imagem
    };

    setPosts([novoPost, ...posts]);

    setNome("");
    setImagem(null);
  }

  function renderizarPost({ item }) {

    return (
      <View style={styles.card}>
        <Text style={styles.nomeAutor}>
          {item.nome}
        </Text>

        <Image
          source={{ uri: item.imagem }}
          style={styles.imagem}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.titulo}>
        VOGUE FEED
      </Text>

      <Text style={styles.subtitulo}>
        Editorial de Alta Moda
      </Text>

      <TextInput
        placeholder="Seu nome"
        placeholderTextColor="#888"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.botaoCamera}
        onPress={abrirCamera}
      >
        <Text style={styles.textoBotao}>
          Fotografar
        </Text>
      </TouchableOpacity>

      {imagem && (
        <Image
          source={{ uri: imagem }}
          style={styles.preview}
        />
      )}

      <TouchableOpacity
        style={styles.botaoPostar}
        onPress={publicarPost}
      >
        <Text style={styles.textoBotao}>
          Publicar Editorial
        </Text>
      </TouchableOpacity>

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderizarPost}
      />

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8F6F3",
    padding: 20
  },

  titulo: {
    fontSize: 42,
    fontWeight: "900",
    letterSpacing: 6,
    textAlign: "center",
    color: "#000",
    marginTop: 10
  },

  subtitulo: {
    textAlign: "center",
    color: "#C9A66B",
    marginBottom: 25,
    letterSpacing: 2,
    fontSize: 12,
    textTransform: "uppercase"
  },

  input: {
    borderWidth: 1,
    borderColor: "#E5E5E5",
    backgroundColor: "#FFF",
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16
  },

  botaoCamera: {
    backgroundColor: "#000",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15
  },

  botaoPostar: {
    backgroundColor: "#C9A66B",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 20
  },

  textoBotao: {
    color: "#FFF",
    fontWeight: "bold",
    letterSpacing: 1
  },

  preview: {
    width: "100%",
    height: 250,
    borderRadius: 10,
    marginBottom: 15
  },

  card: {
    backgroundColor: "#FFF",
    marginBottom: 20,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#EAEAEA",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3
  },

  nomeAutor: {
    fontSize: 18,
    fontWeight: "700",
    padding: 15,
    color: "#000",
    letterSpacing: 1
  },

  imagem: {
    width: "100%",
    height: 350
  }

});