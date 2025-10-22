import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";

export default function NavButtons() {
  const navigation = useNavigation<any>();

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.btn}
        onPress={() => navigation.navigate("Home")}>
        <Text style={styles.txt}>⌂</Text>
      </TouchableOpacity>
      <TouchableOpacity 
        style={styles.btn}
        onPress={() => navigation.navigate("FilterByCourse")}>
        <Text style={styles.txt}>☰</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
    marginBottom: 16
  },
  btn: {
    backgroundColor: colors.secondary,
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center'
  },
  txt: {
    color: colors.background,
    fontSize: 24,
    textAlign: 'center',
  }
});