import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../view/screens/home_screen/HomeScreen";
import ProductDetailsScreen from "../view/screens/product/product_details_screen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="ProductDetails"
          component={ProductDetailsScreen}
          options={({ navigation }) => ({
            title: "SHOP.CO",
            headerLeft: () => (
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="menu" size={24} style={{ marginRight: 16 }} />
              </TouchableOpacity>
            ),
            headerRight: () => (
              <View style={{ flexDirection: "row", gap: 15 }}>
                <TouchableOpacity onPress={() => alert("Search")}>
                  <Ionicons name="search-outline" size={22} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => alert("Cart")}>
                  <Ionicons name="cart-outline" size={22} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => alert("Profile")}>
                  <Ionicons name="person-circle-outline" size={22} />
                </TouchableOpacity>
              </View>
            ),
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
