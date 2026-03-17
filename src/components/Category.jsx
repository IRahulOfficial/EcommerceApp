import { ScrollView, StyleSheet, Text, View, Image } from 'react-native';
import React from 'react';
const logo = {
  uri: 'https://reactnative.dev/img/tiny_logo.png',
};
import CategoryList from '../../data/Category.json';

const Category = () => {
  return (
    <View style={{marginVertical:10}}>
      <ScrollView horizontal contentContainerStyle={styles.scrollContent}
      showsHorizontalScrollIndicator={false}>
        {CategoryList.map(category => (
          <View key={category.id} style={{ flex: 1,marginHorizontal:10}}>
            <View style={styles.Category}>
              <Image
                source={category}
                style={{
                  resizeMode: 'contain',
                  width: '100%',
                  height: '100%',
                }}
              ></Image>
            </View>
            <Text style={styles.label}>{category.label}</Text>
          </View>
        ))} 
      </ScrollView>
    </View>
  );
};

export default Category;

const styles = StyleSheet.create({
  Category: {
    height: 60,
    width: 60,
    borderRadius: 50,
    marginTop: 10,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  scrollContent: {
    paddingHorizontal: 12, // breathing room on sides
  },
  label: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },

});
