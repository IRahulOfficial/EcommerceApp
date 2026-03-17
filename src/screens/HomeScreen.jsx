import { StyleSheet, Text, View, FlatList } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';
import Category from '../components/Category';
import ProductCard from '../components/ProductCard';
import ProductData from '../../data/ProductData.json';
const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Header></Header>
      <Category></Category>
      <FlatList
        data={ProductData}
        renderItem={({ item }) => <ProductCard productData={item} />}
        keyExtractor={item => item.id.toString()}
        numColumns={2} // ← this creates 2 columns
        columnWrapperStyle={styles.row} // ← space between items in row
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      ></FlatList>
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
    justifyContent: 'space-between', // or 'space-around'
    marginBottom: 16,
  },
});
