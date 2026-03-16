import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import { Search, ShoppingCart } from 'lucide-react-native';
const Header = () => {
  return (
    <View style={styles.container}>
      <View style={styles.searchInputBox}>
        <Search></Search>
        <TextInput style={styles.searchInput} placeholder='Search Product...'></TextInput>
      </View>
      <ShoppingCart color="black" style={{ alignSelf: 'center', marginLeft: 10 }} />
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
  container: {
    height: 55,
    // backgroundColor: 'red',
    flexDirection: 'row',
    padding: 10,
    paddingLeft: 15,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: 'row',
    borderWidth: 1,
    // backgroundColor:'red',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5
  },
  searchInput: {
    height: 70,
    width: '90%',
  },

})