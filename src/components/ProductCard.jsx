// ProductCard.jsx
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { HeartIcon } from 'lucide-react-native';

const ProductCard = ({ productData, navigation }) => {
  return (
    <Pressable style={styles.Container} onPress={() => { navigation.navigate("ProductDetails", { product: productData })}} >
      <Image
        source={{ uri: productData.imageUrl || 'https://reactnative.dev/img/tiny_logo.png' }}
        style={styles.image}
        resizeMode="contain"
      />
      <HeartIcon color={'red'} style={{position:'absolute',top:10,right:10}}></HeartIcon>
      <Text style={styles.price}>
        {productData.currency} {productData.price.toLocaleString()}
      </Text>
      <Text style={styles.name} numberOfLines={2}>
        {productData.productName}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  Container: {
    flex: 1,                        // ← important – allows it to grow/shrink in row
    marginHorizontal: 8,            // space between cards
    marginVertical: 8,
    height: 260,                    // fixed height or use aspectRatio
    borderRadius: 15,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },

  image: {
    height: '65%',
    width: '100%',
    resizeMode: 'contain',
  },

  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e91e63',
    paddingHorizontal: 12,
    paddingTop: 8,
  },

  name: {
    fontSize: 14,
    color: '#333',
    paddingHorizontal: 12,
    paddingBottom: 12,
    flexShrink: 1,
  },
});

export default ProductCard;