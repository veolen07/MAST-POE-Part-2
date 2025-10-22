import React, { useState, useRef } from "react";
import {
  View, Text, TouchableOpacity, FlatList, StyleSheet, ImageBackground, Animated, SafeAreaView, Keyboard
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme/colors";
import MenuCard, { MenuItem } from "../components/MenuCard";

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const addAnim = useRef(new Animated.Value(0)).current;

  const runAddAnimation = () => {
    addAnim.setValue(0);
    Animated.spring(addAnim, { toValue: 1, friction: 6, useNativeDriver: true }).start(() => {
      Animated.timing(addAnim, { toValue: 0, duration: 800, delay: 500, useNativeDriver: true }).start();
    });
  };

  const handleAddFromParams = (item: MenuItem) => {
    setMenu((prev) => [item, ...prev]);
    runAddAnimation();
    Keyboard.dismiss();
  };

  const total = menu.length;
  const addScale = addAnim.interpolate({ inputRange: [0,1], outputRange: [0.9,1.05] });
  const addOpacity = addAnim.interpolate({ inputRange: [0,1], outputRange: [0,1] });

  return (
    <ImageBackground 
      source={require("../assets/background.jpg")} 
      style={{flex:1, width: '100%', height: '100%'}}
      imageStyle={{ resizeMode: 'cover' }}>
      <SafeAreaView style={{flex:1}}>
        <View style={styles.header}>
          <Text style={styles.title}>Christoffel's Menu</Text>
          <View style={styles.badge}><Text style={styles.badgeText}>{total} ITEMS</Text></View>
        </View>

        <Animated.View style={[styles.addNotice, { opacity: addOpacity, transform: [{ scale: addScale }] }]} pointerEvents="none">
          <Text style={styles.addNoticeText}>Item added ✓</Text>
        </Animated.View>        <FlatList
          contentContainerStyle={{ padding: 12, paddingBottom: 120 }}
          data={menu}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MenuCard item={item} />}
          ListEmptyComponent={<Text style={styles.empty}>No dishes yet — add some below.</Text>}
        />

        <View style={styles.bottomBar}>
          <TouchableOpacity style={[styles.bottomButton, { backgroundColor: colors.primary }]} onPress={() => navigation.navigate("AddMenuItem", { onAdd: handleAddFromParams })}>
            <Text style={styles.bottomText}>ADD MENU ITEM</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.bottomButton, { backgroundColor: colors.secondary }]} onPress={() => navigation.navigate("FilterByCourse", { menu })}>
            <Text style={styles.bottomText}>FILTER BY COURSE</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  header: { 
    flexDirection: "row", 
    backgroundColor: colors.header, 
    paddingVertical: 14, 
    paddingHorizontal: 16, 
    alignItems: "center", 
    justifyContent: "space-between",
    marginTop: 0,
    zIndex: 10
  },
  title: { color: "#fff", fontSize: 20, fontWeight: "700" },
  badge: { 
    backgroundColor: colors.badge, 
    borderRadius: 12, 
    paddingHorizontal: 8, 
    paddingVertical: 3,
    zIndex: 1
  },
  badgeText: { color: "#fff", fontWeight: "700", fontSize: 12 },
  addNotice: { position: "absolute", right: 16, top: 70, backgroundColor: "#e8f7e7", padding: 8, borderRadius: 6, borderWidth:1, borderColor:"#c7ecc8" },
  addNoticeText: { color: "#2d7a2e", fontWeight: "700" },
  bottomBar: { position: "absolute", left: 10, right: 10, bottom: 20, flexDirection: "row", justifyContent: "space-between" },
  bottomButton: { flex: 1, marginHorizontal: 6, paddingVertical: 14, borderRadius: 8, alignItems: "center" },
  bottomText: { color: "#fff", fontWeight: "700" },
  empty: { color: colors.background, textAlign: "center", marginTop: 20 }
});
