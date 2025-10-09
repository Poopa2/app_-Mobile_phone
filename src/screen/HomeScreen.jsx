import { Platform, StyleSheet, View } from "react-native";
import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../components/Header"; // 1. Import Header เข้ามา

const HomeScreen = () => {
  return (
   <View style={styles.container}>
      <LinearGradient
        // Background Linear Gradient
        colors={["rgba(74, 144, 226, 0.6)", "transparent"]}
        style={styles.background}
      />
      <Header />
    </View>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
    marginTop: Platform.OS == "android" ? 25 : 0,
    padding: 20, // 3. เพิ่ม padding
  },
  background: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    height: 300,
  },
});

