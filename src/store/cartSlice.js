import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, quantity = 1, size = null } = action.payload;
      const existingIndex = state.items.findIndex(
        (it) => it.product.id === product.id && it.size === size
      );
      if (existingIndex >= 0) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({ product, quantity, size });
      }
    },
    removeFromCart: (state, action) => {
      const { productId, size = null } = action.payload;
      state.items = state.items.filter(
        (it) => !(it.product.id === productId && it.size === size)
      );
    },
    increaseQuantity: (state, action) => {
      const { productId, size = null } = action.payload;
      const item = state.items.find(
        (it) => it.product.id === productId && it.size === size
      );
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const { productId, size = null } = action.payload;
      const itemIndex = state.items.findIndex(
        (it) => it.product.id === productId && it.size === size
      );
      if (itemIndex >= 0) {
        const item = state.items[itemIndex];
        if (item.quantity > 1) item.quantity -= 1;
        else state.items.splice(itemIndex, 1);
      }
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity } = cartSlice.actions;
export default cartSlice.reducer;
