import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  View,
  Image,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Divider } from "react-native-paper";
import AntDesign from "@expo/vector-icons/AntDesign";
import TextCus from "../../../components/text";
import FontAwesome from "@expo/vector-icons/FontAwesome";
const colors = ["#5C4033", "#2F4F4F", "#2F2D5E"];
const ProductDetailsScreen = () => {
  const [selected, setSelected] = useState(colors[0]);
  return (
    <SafeAreaView style={styles.container} edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
      >
        <View style={{ gap: 20 }}>
          <View style={{ flexDirection: "row", gap: 5, alignItems: "center" }}>
            <TouchableOpacity
              style={styles.button}
              onPress={() => alert("Hello!")}
            >
              <TextCus variant="titleSmall">Home</TextCus>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert("Profile")}>
              <AntDesign name="right" size={12} color="black" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => alert("Hello!")}
            >
              <TextCus variant="titleSmall">Shop</TextCus>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert("Profile")}>
              <AntDesign name="right" size={12} color="black" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => alert("Hello!")}
            >
              <TextCus variant="titleSmall">Men</TextCus>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => alert("Profile")}>
              <AntDesign name="right" size={12} color="black" />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.button}
              onPress={() => alert("Hello!")}
            >
              <TextCus variant="titleSmall">T-shirts</TextCus>
            </TouchableOpacity>
          </View>
          <View style={{ gap: 12 }}>
            <Image
              source={require("../../../assets/images/product.png")}
              style={styles.mainProductImage}
            />
            <View style={{ flexDirection: "row", gap: 12 }}>
              <Image
                source={require("../../../assets/images/product.png")}
                style={styles.productImage}
              />
              <Image
                source={require("../../../assets/images/product.png")}
                style={styles.productImage}
              />
              <Image
                source={require("../../../assets/images/product.png")}
                style={styles.productImage}
              />
            </View>
            <TextCus variant="headline_xl_bold">
              One Life Graphic T-shirt
            </TextCus>
            <View
              style={{ flexDirection: "row", gap: 16, alignItems: "center" }}
            >
              <View style={{ flexDirection: "row", gap: 4 }}>
                <FontAwesome name="star" size={12} color="gold" />
                <FontAwesome name="star" size={12} color="gold" />
                <FontAwesome name="star" size={12} color="gold" />
                <FontAwesome name="star" size={12} color="gold" />
                <FontAwesome name="star-half" size={12} color="gold" />
              </View>
              <TextCus variant="bodyMedium">4.5/5</TextCus>
            </View>
            <View
              style={{ flexDirection: "row", gap: 10, alignItems: "center" }}
            >
              <TextCus variant="headline_xl_medium">$260</TextCus>
              <TextCus variant="headline_xl_medium_priceWas">$300</TextCus>
              <TextCus variant="label_sm_medium_salePill">-40%</TextCus>
            </View>
          </View>
          <TextCus variant="body_sm">
            This graphic t-shirt which is perfect for any occasion. Crafted from
            a soft and breathable fabric, it offers superior comfort and style.
          </TextCus>
          <View style={{ gap: 24 }}>
            <Divider />
            <View style={{ gap: 16 }}>
              <TextCus variant="body_sm">Select Colors</TextCus>
              <View style={{ flexDirection: "row", gap: 10 }}>
                {colors.map((color) => (
                  <TouchableOpacity
                    key={color}
                    onPress={() => setSelected(color)}
                    style={[
                      styles.colorCircle,
                      { backgroundColor: color },
                      selected === color && styles.selectedCircle,
                    ]}
                  />
                ))}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProductDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  mainProductImage: {
    width: "100%",
    height: 300,
    borderRadius: 20,
  },
  productImage: {
    width: 116,
    height: 100,
    borderRadius: 20,
  },
  colorCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "transparent",
  },
  selectedCircle: {
    borderColor: "black",
  },
});
