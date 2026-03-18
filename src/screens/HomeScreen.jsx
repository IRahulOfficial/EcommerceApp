import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Category from '../components/Category';
import ProductCard from '../components/ProductCard';
import ProductData from '../../data/ProductData.json';
import ProductDetails from '../components/ProductDetails'
const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header></Header>
      {/* <Category></Category>
      <FlatList
        data={ProductData}
        renderItem={({ item }) => <ProductCard productData={item} />}
        keyExtractor={item => item.id.toString()}
        numColumns={2} 
        columnWrapperStyle={styles.row} 
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      ></FlatList> */}
    
    <ProductDetails></ProductDetails>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 8,
    paddingBottom: 20,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
});
