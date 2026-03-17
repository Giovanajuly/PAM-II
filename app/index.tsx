import Card from "@/components/Card";
import Categories from "@/components/Categories";
import { FlatList, Text, View } from "react-native";
import Perfil from "../components/Perfil";
import { pets } from "../data/pets";

export default function Home() {
  return (
    <View style={{alignItems: "center"}}>
      <Text></Text>
      <Perfil />
      <Categories />
       <FlatList
        data={pets}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => <Card pet={item} />}
      />

    </View>
  );
}