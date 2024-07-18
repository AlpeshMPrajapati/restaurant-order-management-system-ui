import { combineSlices, configureStore } from "@reduxjs/toolkit";
import CartSlice from "./slices/CartSlice";
import AuthSlice from "./slices/AuthSlice";
import MenuSlice from "./slices/MenuSlice";
import { loadState } from "../services/localStorage.services";
import OrderSlice from "./slices/OrderSlice";
import TableSlice from "./slices/TableSlice";
import DashboardSlice from "./slices/DashboardSlice";
import NotificationSlice from "./slices/NotificationSlice";
import TypeSlice from "./slices/TypeSlice";

const rootReducer = combineSlices({
  cart: CartSlice,
  auth: AuthSlice,
  menu: MenuSlice,
  order: OrderSlice,
  table: TableSlice,
  dashboard: DashboardSlice,
  notification:NotificationSlice,
  type:TypeSlice
});

const persistedState = loadState();

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }),
  preloadedState: persistedState,
});

