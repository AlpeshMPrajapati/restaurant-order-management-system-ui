import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosGET } from "../../services/axios.services";

export const fetchMonthWiseOrder = createAsyncThunk(
  "orders/fetchMonthWiseOrder",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosGET("/dashboard/getMonthWiseData");
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message);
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
      return rejectWithValue(error?.response?.data?.message);
    }
  }
);

export const fetchMonthWiseRevenue = createAsyncThunk(
  "orders/fetchMonthWiseRevenue",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosGET("/dashboard/getMonthlyRevenue");
      return res?.data;
    } catch (error) {
      return rejectWithValue(error?.response?.data?.message);
    }
  }
);

// Initial state
const initialState = {
  // store all data for chart
  monthWiseOrder: [],
  trendingItems: [],
  monthWiseRevenue: [],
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
      .addCase(fetchMonthWiseOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMonthWiseOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.monthWiseOrder = action.payload;
      })
      .addCase(fetchMonthWiseOrder.rejected, (state, action) => {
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
      .addCase(fetchMonthWiseRevenue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMonthWiseRevenue.fulfilled, (state, action) => {
        state.loading = false;
        state.monthWiseRevenue = action.payload;
      })
      .addCase(fetchMonthWiseRevenue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearOrderError } = DashboardSlice.actions;

export default DashboardSlice.reducer;
