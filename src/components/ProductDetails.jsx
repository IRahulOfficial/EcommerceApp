import { StyleSheet, Text, View, Image, Pressable, TouchableOpacity } from 'react-native'
import React from 'react'
import { Minus, Plus, ShoppingCart, Star } from 'lucide-react-native';
const logo = {
  uri: 'https://reactnative.dev/img/tiny_logo.png',
};

const ProductDetails = () => {
  return (
    <>
      <View style={{ flex: 4 / 10, }}>
        <Image source={logo} style={{ width: '100%', height: '100%', resizeMode: 'cover' }}></Image>
      </View>
      <View style={{ flex: 6 / 10, marginHorizontal: 15 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 }}>
          <Text style={{ fontSize: 30 }}>Blue Mobile Phone</Text>
          <ShoppingCart size={30}></ShoppingCart>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 10 }}>
          <Star></Star>
          <Text> 4.9 | 1.3k Reviews</Text>
        </View>
        <View>
          <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Rs. 4999</Text>
        </View>
        <Text style={{ fontWeight: 'bold' }}>Description</Text>
        <Text>Deprecated Gradle features were used in this build, making it incompatible with Gradle 10.
          You can use '--warning-mode all' to show the individual deprecation warnings and determine if they come from your own scripts or plugins.</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text> Quantity</Text>
          <Pressable><Minus></Minus></Pressable>
          <Text>1</Text>
          <Pressable><Plus></Plus></Pressable>
        </View>
        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}>
          <View>
            <Text>Total Price</Text>
            <Text>Rs 2,999</Text>
          </View>
          <TouchableOpacity><Text>Buy Now</Text></TouchableOpacity>
        </View>
      </View>
    </>

  )
}

export default ProductDetails

const styles = StyleSheet.create({})