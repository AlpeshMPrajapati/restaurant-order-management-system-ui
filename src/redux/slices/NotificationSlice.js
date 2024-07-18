import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosGET } from "../../services/axios.services";

export const getNotificationsById = createAsyncThunk(
  "notification/getNotificationsById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosGET(`/notifications/user/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const readNotificationOfUser = createAsyncThunk(
  "notification/readNotificationOfUser",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosGET(`/notifications/user/read?userId=${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const clearNotificationOfUser = createAsyncThunk(
  "notification/clearNotificationOfUser",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosGET(`/notifications/user/clear?userId=${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const NotificationSlice = createSlice({
  name: "notifications",
  initialState: {
    notifications: [],
    loading: false,
    error: false,
    errors: [],
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(getNotificationsById.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(getNotificationsById.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
      })
      .addCase(getNotificationsById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(readNotificationOfUser.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(readNotificationOfUser.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
      })
      .addCase(readNotificationOfUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(clearNotificationOfUser.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(clearNotificationOfUser.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
      })
      .addCase(clearNotificationOfUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});


export default NotificationSlice.reducer;
