import React, { useState } from "react";
import { View, Text, FlatList, StyleSheet, ImageBackground, SafeAreaView } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { colors } from "../theme/colors";
import MenuCard from "../components/MenuCard";
import { useRoute } from "@react-navigation/native";
import NavButtons from "../components/NavButtons";

export default function FilterByCourseScreen() {
  const route = useRoute<any>();
  const menu = route.params?.menu || [];
  const [selected, setSelected] = useState("Starters");
  const filtered = menu.filter((m: any) => m.course === selected);

  return (
    <ImageBackground 
      source={require("../assets/background.jpg")} 
      style={{flex:1, width: '100%', height: '100%'}} 
      imageStyle={{resizeMode: 'cover'}}>
      <SafeAreaView style={{flex:1, padding:16}}>
        <NavButtons />
        <Text style={styles.heading}>Filter by Course</Text>
        <View style={styles.pickerWrap}>
            <Picker selectedValue={selected} onValueChange={setSelected}>
            <Picker.Item label="Starters" value="Starters" />
            <Picker.Item label="Mains" value="Mains" />
            <Picker.Item label="Dessert" value="Dessert" />
            <Picker.Item label="Drinks" value="Drinks" />
          </Picker>
        </View>

        <FlatList
          data={filtered}
          keyExtractor={(i) => i.id}
          renderItem={({item}) => <MenuCard item={item} />}
          ListEmptyComponent={<Text style={{marginTop:20,color:colors.background}}>No items for this course.</Text>}
        />
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  heading: { fontSize: 20, fontWeight: "700", color: colors.background, marginBottom: 10 },
  pickerWrap: { borderWidth:1, borderColor:"#ddd", borderRadius:6, backgroundColor:"#fff", marginBottom:12 }
});
