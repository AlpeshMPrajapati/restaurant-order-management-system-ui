import { combineSlices, configureStore } from "@reduxjs/toolkit";
import CartSlice from "./slices/CartSlice";
import AuthSlice from "./slices/AuthSlice";
import MenuSlice from "./slices/MenuSlice";
import storage from "redux-persist/lib/storage";
import { persistStore, persistReducer } from "redux-persist";
import OrderSlice from "./slices/OrderSlice";
import TableSlice from "./slices/TableSlice";
import DashboardSlice from "./slices/DashboardSlice";
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart", "auth"],
};

const rootReducer = combineSlices({
  cart: CartSlice,
  auth: AuthSlice,
  menu: MenuSlice,
  order: OrderSlice,
  table:TableSlice,
  dashboard:DashboardSlice
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware({serializableCheck:false}),
});

export const persistor = persistStore(store);
