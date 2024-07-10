import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Thunks for fetching, creating, updating, and deleting orders
export const fetchOrders = createAsyncThunk("orders/fetchOrders", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get("/orders");
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message
    );
  }
});

export const fetchOrderById = createAsyncThunk("orders/fetchOrderById", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.get(`/orders/${id}`);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message
    );
  }
});

export const createOrder = createAsyncThunk("orders/createOrder", async (order, { rejectWithValue }) => {
  try {
    const res = await axios.post("/orders", order);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const updateOrder = createAsyncThunk("orders/updateOrder", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`/orders/${id}`, data);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const deleteOrder = createAsyncThunk("orders/deleteOrder", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.delete(`/orders/${id}`);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message
    );
  }
});

// Initial state
const initialState = {
  orders: [],
  order: null,
  loading: false,
  error: null,
};

// Order slice
const orderSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderById.fulfilled, (state, action) => {
        state.loading = false;
        state.order = action.payload;
      })
      .addCase(fetchOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders.push(action.payload);
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateOrder.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.orders.findIndex((order) => order.id === action.payload.id);
        if (index !== -1) {
          state.orders[index] = action.payload;
        }
      })
      .addCase(updateOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = state.orders.filter((order) => order.id !== action.meta.arg);
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearOrderError } = orderSlice.actions;

export default orderSlice.reducer;
