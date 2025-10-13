import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";

const ProductCard = ({ item, isLiked, setIsLiked }) => { // [cite: 987]
  return (
    <View style={styles.container}>
      <Image source={{ uri: item.image }} style={styles.coverImage} /> 

      <View style={styles.contentContainer}>
        <Text style={styles.title}>{item.title}</Text> 
        <Text style={styles.price}>${item.price}</Text> 
      </View>
      <TouchableOpacity
        onPress={() => setIsLiked(!isLiked)}
        style={styles.likeContainer}
      >
        {isLiked ? (
          <FontAwesome name="heart" color={"red"} size={15} />
        ) : (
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
    zIndex: 1,
  },
});