import {
  Platform,
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
} from "react-native";

import React from "react";

import { LinearGradient } from "expo-linear-gradient";

import Header from "../components/Header";

import { SafeAreaView } from "react-native-safe-area-context"; // 1. Import เข้ามา

import Category from "../components/Category";

import ProductCard from "../components/ProductCard";

const HomeScreen = () => {
  return (
    // 2. เปลี่ยนจาก View เป็น SafeAreaView

    <SafeAreaView style={styles.container}>
      <LinearGradient
        // Background Linear Gradient

        colors={["rgba(74, 144, 226, 0.6)", "transparent"]}
        style={styles.background}
      />

      <Header />

      <Text style={styles.headingText}>Match Your Style</Text>
      <View style={styles.inputContainer}>
        <Image
          source={require("../assets/search.png")}
          style={styles.searchIcon}
        />
        <TextInput placeholder="Search" style={styles.textInput} />
      </View>

      <Category />
            <View style={{ flexDirection: "row" }}>
        <ProductCard />
        <ProductCard />
      </View>

    </SafeAreaView> // 2. เปลี่ยนจาก View เป็น SafeAreaView
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: "white",

    padding: 20,

    marginTop: Platform.OS === "android" ? 25 : 0, // <-- เพิ่มกลับเข้ามา ถูกต้องแล้ว
  },

  background: {
    position: "absolute",

    left: 0,

    right: 0,

    top: 0,

    height: 300,
  },

  headingText: {
    fontSize: 28,

    color: "#000000",

    marginVertical: 20,
  },

  inputContainer: {
    width: "100%",

    backgroundColor: "#FFFFFF",

    height: 48,

    borderRadius: 12,

    alignItems: "center",

    flexDirection: "row",
  },

  searchIcon: {
    height: 26,

    width: 26,

    marginHorizontal: 12,
  },

  textInput: {
    fontSize: 18,
  },
});
