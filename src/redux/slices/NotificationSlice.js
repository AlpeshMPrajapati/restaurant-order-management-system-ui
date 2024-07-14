import { createSlice } from '@reduxjs/toolkit';

export const NotificationSlice = createSlice({
  name: 'notifications',
  initialState: [],
  reducers: {
    addNotification: (state, action) => {
      state.push(action.payload);
    },
    removeNotification: (state, action) => {
      return state.filter((_, index) => index !== action.payload);
    },
  },
});

export const { addNotification, removeNotification } = NotificationSlice.actions;

export default NotificationSlice.reducer;
