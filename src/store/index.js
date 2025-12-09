import { configureStore } from '@reduxjs/toolkit';
import { productsSlice } from './productsSlice';
import cartReducer from './cartSlice';

export const store = configureStore({
  reducer: {
    products: productsSlice.reducer,
    cart: cartReducer,
  },
});

export default store;