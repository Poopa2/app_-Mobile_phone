import {
  Platform,
  StyleSheet,
  View,
  Text,
  Image,
  TextInput,
  FlatList,
} from "react-native";
import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import Header from "../components/Header";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import Category from "../components/Category";
import ProductCard from "../components/ProductCard";

const HomeScreen = () => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#4A90E2" />
      <LinearGradient
        colors={["rgba(74, 144, 226, 0.6)", "transparent"]}
        style={styles.background}
      />
      <View style={{ flex: 1 }}>
        <FlatList
          ListHeaderComponent={
            <>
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
            </>
          }
          data={[1, 2, 3, 4, 5, 6]} // <-- กลับมาใช้ข้อมูลจำลอง
          renderItem={({ item }) => (
            <ProductCard isLiked={isLiked} setIsLiked={setIsLiked} />
          )}
          numColumns={2}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;

// ... styles เหมือนเดิม
const styles = StyleSheet.create({
    container: {
    flex: 1,
    backgroundColor: "white",
    paddingTop: Platform.OS === "android" ? 25 : 0,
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
    paddingHorizontal: 20,
  },
  inputContainer: {
    marginHorizontal: 20,
    width: "90%",
    alignSelf: 'center',
    backgroundColor: "#FFFFFF",
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    flexDirection: "row",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIcon: {
    height: 26,
    width: 26,
    marginHorizontal: 12,
  },
  textInput: {
    fontSize: 18,
    flex: 1,
  },
});