import React from 'react';
import { NavigationContainer } from "@react-navigation/native";
import ProductDetailsScreen from "./screens/ProductDetailsScreen";
import ProductsScreen from "./screens/ProductsScreen";
import ShoppingCart from "./screens/ShoppingCart";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Pressable, Text } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

const HeaderCartIcon = ({ navigation }) => {
  const items = useSelector((state) => state.cart.items);
  const count = items.reduce((s, it) => s + it.quantity, 0);
  return (
    <Pressable onPress={() => navigation.navigate('Cart')} style={{ flexDirection: 'row' }}>
      <FontAwesome5 name='shopping-cart' size={18} color='gray' />
      <Text style={{ marginLeft: 5, fontWeight: '500' }}>{count}</Text>
    </Pressable>
  );
};

const Navigation = () => {
  return (
    <NavigationContainer >
      <Stack.Navigator screenOptions={{contentStyle:{backgroundColor:'white'}}}>
        <Stack.Screen name="Products" component={ProductsScreen} 
        options={({navigation})=>({ headerRight: () => <HeaderCartIcon navigation={navigation} /> })} />
        <Stack.Screen name="Product Detail" component={ProductDetailsScreen} options={{ presentation: 'fullScreenModal' }} />
        <Stack.Screen name="Cart" component={ShoppingCart} />
      </Stack.Navigator>

    </NavigationContainer>
  )
}
export default Navigation;