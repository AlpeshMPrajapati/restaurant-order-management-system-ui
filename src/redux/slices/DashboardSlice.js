import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosGET } from "../../services/axios.services";

export const fetchOrderData = createAsyncThunk(
  "orders/fetchOrderData",
  async (filter, { rejectWithValue }) => {
    try {
      const res = await axiosGET(
        `/dashboard/getOrderData?filter=${filter}`
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.message);
    }
  }
);

export const fetchTrendingItems = createAsyncThunk(
  "orders/fetchTrendingItems",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosGET("/dashboard/getTrendingItem");
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.message);
    }
  }
);

export const fetchRevenue = createAsyncThunk(
  "orders/fetchRevenue",
  async (filter, { rejectWithValue }) => {
    try {
      const res = await axiosGET(
        `/dashboard/getRevenueData?filter=${filter}`
      );
      return res?.data;
    } catch (error) {
      return rejectWithValue(error?.message);
    }
  }
);

// Initial state
const initialState = {
  // store all data for chart
  orderData: [],
  trendingItems: [],
  revenueData: [],
  loading: false,
  error: null,
};

// Order slice
const DashboardSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    clearOrderError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrderData.fulfilled, (state, action) => {
        state.loading = false;
        state.orderData = action.payload;
      })
      .addCase(fetchOrderData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchTrendingItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrendingItems.fulfilled, (state, action) => {
        state.loading = false;
        state.trendingItems = action.payload;
      })
      .addCase(fetchTrendingItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchRevenue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.revenueData = action.payload;
      })
      .addCase(fetchRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearOrderError } = DashboardSlice.actions;

export default DashboardSlice.reducer;
