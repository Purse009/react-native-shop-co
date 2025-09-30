import React from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { useFonts } from "expo-font";

export default function App() {
  const [loaded] = useFonts({
    "IntegralCF-Bold": require("./src/assets/fonts/Fontspring-DEMO-integralcf-bold.otf"),
    "IntegralCF-Regular": require("./src/assets/fonts/Fontspring-DEMO-integralcf-regular.otf"),
    "Satoshi-Regular": require("./src/assets/fonts/Satoshi-Regular.ttf"),
    "Satoshi-Medium": require("./src/assets/fonts/Satoshi-Medium.ttf"),
    "Satoshi-Bold": require("./src/assets/fonts/Satoshi-Bold.ttf"),
  });

  if (!loaded) return null;
  return (
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  );
}
