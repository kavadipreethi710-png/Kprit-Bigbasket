import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "cart",
  initialState: [],

  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.find(
        item => item.id === action.payload.id
      );

      if (existingItem) {
        existingItem.quantity = (existingItem.quantity || 1) + 1;
      } else {
        state.push({
          ...action.payload,
          quantity: 1
        });
      }
    },

    increaseQuantity: (state, action) => {
      const item = state[action.payload];

      if (item) {
        item.quantity = (item.quantity || 1) + 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const index = action.payload;
      const item = state[index];

      if (item) {
        const quantity = item.quantity || 1;

        if (quantity > 1) {
          item.quantity = quantity - 1;
        } else {
          state.splice(index, 1);
        }
      }
    },

    removeFromCart: (state, action) => {
      state.splice(action.payload, 1);
    },

    clearCart: () => {
      return [];
    }
  }
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} = CartSlice.actions;

export default CartSlice.reducer;