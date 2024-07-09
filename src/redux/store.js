import { configureStore } from "@reduxjs/toolkit";
import CartSlice from "./slices/CartSlice";
import AuthSlice from "./slices/AuthSlice";

export const store = configureStore({
  reducer: {
    cart: CartSlice,
    auth: AuthSlice,
  },
});
