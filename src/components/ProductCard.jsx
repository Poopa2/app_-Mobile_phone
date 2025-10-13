import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React, { useState } from "react";
// 1. เปลี่ยน import จาก AntDesign เป็น FontAwesome
import { FontAwesome } from "@expo/vector-icons";

const ProductCard = () => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/girl2.png")}
        style={styles.coverImage}
      />
      <View style={styles.contentContainer}>
        <Text style={styles.title}>Test</Text>
        <Text style={styles.price}>$9.99</Text>
      </View>
      <TouchableOpacity
        onPress={() => setIsLiked(!isLiked)}
        style={styles.likeContainer}
      >
        {isLiked ? (
          // 2. เปลี่ยน Component และชื่อไอคอน
          <FontAwesome name="heart" color={"red"} size={15} />
        ) : (
          // 2. เปลี่ยน Component และชื่อไอคอน (hearto -> heart-o)
          <FontAwesome name="heart-o" color={"black"} size={15} />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default ProductCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 10,
  },
  coverImage: {
    height: 256,
    width: "100%",
    borderRadius: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#444444",
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    color: "#444444",
  },
  contentContainer: {
    paddingHorizontal: 5,
  },
  likeContainer: {
    position: "absolute",
    padding: 5,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    right: 10,
    top: 10,
  },
});