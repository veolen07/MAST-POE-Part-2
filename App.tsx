import React from "react";
import { View, StyleSheet } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./screens/HomeScreen";
import AddMenuItemScreen from "./screens/AddMenuItemScreen";
import FilterByCourseScreen from "./screens/FilterByCourseScreen";
import { colors } from "./theme/colors";

export type RootStackParamList = {
  Home: undefined;
  AddMenuItem: undefined;
  FilterByCourse: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <View style={styles.appRoot}>
      <View style={styles.phoneFrame}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home" screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="AddMenuItem" component={AddMenuItemScreen} />
            <Stack.Screen name="FilterByCourse" component={FilterByCourseScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  appRoot: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: colors.background },
  phoneFrame: {
    width: 360,
    aspectRatio: 9 / 16,
    backgroundColor: colors.background,
    borderRadius: 12,
    overflow: "hidden",
    // subtle shadow for native platforms
    elevation: 3,
  },
});
