import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, Keyboard, Platform, SafeAreaView, ImageBackground } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { colors } from "../theme/colors";
import { useNavigation, useRoute } from "@react-navigation/native";
import { MenuItem } from "../components/MenuCard";
import NavButtons from "../components/NavButtons";

let bgSrc: any;
try {
  bgSrc = require("../assets/background.jpg");
} catch (e) {
  bgSrc = require("../assets/splash-icon.png");
}

export default function AddMenuItemScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const onAdd = route.params?.onAdd;
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [course, setCourse] = useState("Starters");
  const [price, setPrice] = useState("");

  const handleAdd = () => {
    const tName = name.trim();
    const tDesc = description.trim();
    const p = Number(price);
    if (!tName) { Alert.alert("Validation", "Please enter dish name."); return; }
    if (!tDesc) { Alert.alert("Validation", "Please enter description."); return; }
    if (!price || Number.isNaN(p) || p < 0) { Alert.alert("Validation", "Please enter a valid price."); return; }

    const newItem: MenuItem = { id: Date.now().toString(), name: tName, description: tDesc, course, price: p };
    if (typeof onAdd === "function") onAdd(newItem);
    Keyboard.dismiss();
    Alert.alert("Success", "Item added", [{ text: "OK", onPress: () => navigation.goBack() }]);
  };

  return (
    <ImageBackground source={bgSrc} style={{ flex: 1, width: '100%', height: '100%' }} imageStyle={{ resizeMode: "cover", width: '100%', height: '100%' }}>
      <SafeAreaView style={{flex:1, width: '100%', height: '100%'}}>
        <NavButtons />
        <View style={styles.header}>
          <Text style={styles.heading}>Add Menu Item</Text>
        </View>
        <View style={{padding: 16}}>
          <TextInput style={styles.input} placeholder="Dish name" value={name} onChangeText={setName} />
          <TextInput style={[styles.input, styles.textarea]} placeholder="Short description" value={description} onChangeText={setDescription} multiline />
          <View style={styles.pickerWrap}>
            <Picker selectedValue={course} onValueChange={(v) => setCourse(v)}>
              <Picker.Item label="Starters" value="Starters" />
              <Picker.Item label="Mains" value="Mains" />
              <Picker.Item label="Dessert" value="Dessert" />
              <Picker.Item label="Drinks" value="Drinks" />
            </Picker>
          </View>
          <TextInput style={styles.input} placeholder="Price (ZAR)" keyboardType={Platform.OS === "ios" ? "decimal-pad" : "numeric"} value={price} onChangeText={setPrice} />
          <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
            <Text style={styles.addButtonText}>Add Menu Item</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  header: { 
    backgroundColor: colors.header,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 10
  },
  heading: { 
    fontSize: 20, 
    fontWeight: "700", 
    color: "#fff",
    textAlign: "center"
  },
  input: { backgroundColor: "#fff", borderRadius: 8, padding: 10, marginVertical: 6, borderWidth: 1, borderColor: "#ddd" },
  textarea: { height: 80, textAlignVertical: "top" },
  pickerWrap: { borderWidth: 1, borderColor: "#ddd", borderRadius: 6, backgroundColor: "#fff", marginVertical: 6 },
  addButton: { backgroundColor: colors.primary, padding: 12, borderRadius: 8, alignItems: "center", marginTop: 10 },
  addButtonText: { color: "#fff", fontWeight: "700" }
});
