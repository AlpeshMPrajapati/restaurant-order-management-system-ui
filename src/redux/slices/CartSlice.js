import { createSlice } from "@reduxjs/toolkit";

export const CartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    add: (state, action) => {
      state.push(action.payload);
    },
    remove: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
    updateCart: (state, action) => {
      const { itemId, quantity, type_id } = action.payload;
      const item = state.find((item) => item.id === itemId);
      if (item) {
        item.quantity = quantity;
        item.type_id = type_id;
      }
    },
    clearCart: (state, action) => {
      return [];
    },
  },
});

export const { add, remove, updateCart, clearCart } = CartSlice.actions;

export default CartSlice.reducer;
