import { Image, StyleSheet, Text, View } from "react-native";

type Pet = {
  nome: string;
  idade: string;
  imagem: string;
};

export default function Card({ pet }: { pet: Pet }) {
  return (
    <View style={styles.card}>
      
      <Image source={{ uri: pet.imagem }} style={styles.image} />

      <Text style={styles.nome}>{pet.nome}</Text>
      <Text style={styles.idade}>{pet.idade}</Text>

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 10
  },

  nome: {
    fontWeight: "bold",
    marginTop: 8
  },

  idade: {
    color: "gray"
  }
});