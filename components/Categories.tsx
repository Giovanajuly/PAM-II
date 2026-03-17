import { ScrollView, StyleSheet, Text, View } from "react-native";


const categorias = ["Cachorros", "Gatos", "Pássaros"];

export default function Categories() {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
    >
      {categorias.map((cat, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.text}>{cat}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15
  },

  card: {
    backgroundColor: "#eee",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10
  },

  text: {
    fontWeight: "bold"
  }

});