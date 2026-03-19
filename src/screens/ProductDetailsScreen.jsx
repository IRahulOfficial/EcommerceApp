import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableOpacity,
} from 'react-native';
import React from 'react';
import { Minus, Plus, ShoppingCart, Star } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const logo = {
  uri: 'https://reactnative.dev/img/tiny_logo.png',
};

const ProductDetails = ({ route }) => {
  const { product } = route.params;
  console.log(product)
  return (
    <SafeAreaView style={{flex:1}}>
      <View style={{ flex: 4 / 10 }}>
        <Image
          source={logo}
          style={{ width: '100%', height: '100%', resizeMode: 'cover' }}
        ></Image>
      </View>
      <View style={{ flex: 6 / 10, marginHorizontal: 15 }}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingVertical: 10,
          }}
        >
          <Text style={{ fontSize: 30 }}>{product.productName}</Text>
          <ShoppingCart size={30}></ShoppingCart>
        </View>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 10,
          }}
        >
          <Star></Star>
          <Text> {product.rating} | {product.review} Reviews</Text>
        </View>
        <View>
          <Text style={{ fontSize: 20, fontWeight: 'bold' }}>Rs. 4999</Text>
        </View>
        <Text style={{ fontWeight: 'bold' }}>Description</Text>
        <Text>
          {product.description}
        </Text>
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text> Quantity</Text>
          <Pressable>
            <Minus></Minus>
          </Pressable>
          <Text>1</Text>
          <Pressable>
            <Plus></Plus>
          </Pressable>
        </View>
        <View
          style={{
            flex: 1,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems:'flex-end',
            paddingBlockEnd:25
          }}
        >
          <View>
            <Text style={{fontSize:18,fontWeight:'600'}}>Total Price</Text>
            <Text style={{fontSize:18,fontWeight:'600'}}>Rs {product.price}</Text>
          </View>
          <Pressable style={{width:'70%',height:40,backgroundColor:'#9B8EC7',justifyContent:'center',borderRadius:10}}>
            <Text style={{textAlign:'center',fontSize:26,color:'#FFF',fontWeight:'bold'}}>Buy Now</Text>
          </Pressable>
        </View>
      </View>
    </ SafeAreaView>
  );
};

export default ProductDetails;

const styles = StyleSheet.create({});
