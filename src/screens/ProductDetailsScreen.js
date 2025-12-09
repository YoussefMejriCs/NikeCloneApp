import { StyleSheet, Text, View, Image, FlatList, useWindowDimensions, ScrollView, Pressable } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';

const ProductDetailsScreen = ({ navigation }) => {
        const product = useSelector((state) => state.products.selectedProduct);
        const dispatch = useDispatch();
        if (!product) return null;

        const { width } = useWindowDimensions();

        const handleAddToCart = () => {
            const size = product.sizes && product.sizes.length ? product.sizes[0] : null;
            dispatch(addToCart({ product, quantity: 1, size }));
            navigation.navigate('Cart');
        };

        return (
                <View>
                    <ScrollView>
                        <FlatList
                                data={product.images}
                                renderItem={({ item }) => (
                                        <Image source={{ uri: item }} style={{ width, aspectRatio: 1 }} />
                                )}
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                pagingEnabled
                        />

                        <View style={{ padding: 20 }}>
                            <Text style={styles.title}>{product.name}</Text>
                            <Text style={styles.price}>${product.price}</Text>
                            <Text style={styles.description}>{product.description}</Text>
                        </View>
                    </ScrollView>
                    <Pressable onPress={handleAddToCart} style={styles.button}>
                        <Text style={styles.buttonText}>Add to cart</Text>
                    </Pressable>
                </View>
        );
}

const styles = StyleSheet.create({
    title:{
        fontSize:34,
        fontWeight:'bold',
        marginVertical:10,
    },
    price:{
        fontWeight:'500',
        fontSize:16,
        letterSpacing:1.5,

    },
    description:{
        marginVertical:10,
        fontSize:8,
        lineHeight:30,
        fontWeight:'300'
    },
    button:{
position:'absolute',
backgroundColor:'black',
bottom:30,
width:'90%',
alignSelf:'center',
padding:20,
borderRadius:100,
alignItems:'center'
    },
    buttonText:{
        color:'white',
        fontWeight:'500',
        fontSize:16,

    }

});

export default ProductDetailsScreen;