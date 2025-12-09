import { FlatList, StyleSheet, View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import CartListItem from '../components/CartListItem';

const ShoppingCart = () => {
  const cart = useSelector((state) => state.cart.items);
  const total = cart.reduce((sum, it) => sum + it.product.price * it.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        renderItem={({ item }) => <CartListItem cartItem={item} />}
        contentContainerStyle={{ paddingBottom: 100 }}
        ListEmptyComponent={<Text style={{padding:20}}>Your cart is empty</Text>}
      />
      <View style={styles.footer}>
        <Text style={styles.text}>Total: ${total.toFixed(2)}</Text>
        <View style={styles.button}>
            <Text style={styles.buttonText}>Checkout</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderColor: 'gainsboro',
    padding: 20,
  },
  text: {
    fontSize: 18,
    fontWeight: '500',
    marginBottom: 10,
  },
  button: {
    backgroundColor: 'black',
    width: '100%',
    padding: 15,
    borderRadius: 100,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '500',
  }
});

export default ShoppingCart;