import { Image, StyleSheet, Text, View } from "react-native";

export default function Perfil() {
  return (
    <View style={styles.container}>


        <Image
       source={require("../assets/images/perfil.png")}
        style={styles.image}
      />
       <Text style={styles.nome}>Giovana</Text>

      <Text style={styles.email}>giovana@lalala.com</Text>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    alignItems: "center",
    marginBottom: 20
  },

  image: {
    width: 100,
    height: 100,
    borderRadius: 50, //redondo
    marginBottom: 10
  },

  nome: {
    fontSize: 20,
    fontWeight: "bold"
  },

  email: {
    color: "gray"
  }
  });