import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import { colors } from "../theme/colors";

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  course: string;
  price: number;
};

type Props = { item: MenuItem };

const courseImages: Record<string, any> = {
  Starters: require("../assets/starters.png"),
  Mains: require("../assets/mains.png"),
  Dessert: require("../assets/dessert.png"),
  Drinks: require("../assets/drinks.png"),
};

export default function MenuCard({ item }: Props) {
  return (
    <View style={styles.card}>
      <Image source={courseImages[item.course]} style={styles.image} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{item.name}</Text>
        <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: colors.card,
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  image: { width: 60, height: 60, borderRadius: 6, marginRight: 12, backgroundColor: "#ccc" },
  title: { fontWeight: "700", fontSize: 15 },
  desc: { color: colors.muted, fontSize: 13, marginTop: 4 },
  price: { color: colors.primary, fontWeight: "600", marginTop: 6 }
});
