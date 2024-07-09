import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const signup = createAsyncThunk(
  "auth/signup",
  async (user, { rejectWithValue }) => {
    try {
      const res = await axios.post("/register", user);
      console.log("res.data : ", res);
      return res.data;
    } catch (error) {
      console.log(error);
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const currUser = createAsyncThunk("auth/currUser", async () => {
  const res = await axios.get("/currUser");
  return res.data.success;
});

export const getUserById = createAsyncThunk("auth/getUserById", async (id) => {
  const res = await axios.get(`/user/${id}`);
  return res.data.user;
});

export const logout = createAsyncThunk(
  "users/logout",
  async () => {
    const res = await axios.get("/logout");
    return res.data.success
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axios.post("/login", data);
      console.log(res.data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

const AuthSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    user: {},
    loading: false,
    error: false,
    isLoggedIn:false
  },
  reducers: {
    clearError: (state) => {
      state.error = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(signup.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.users.push(action.payload);
      })
      .addCase(signup.rejected, (state, action) => {
        console.log(action);
        state.error = action.payload;
        state.loading = false;
      });

    builder
      .addCase(currUser.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(currUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = action.payload;
      })
      .addCase(currUser.rejected, (state, action) => {
        state.loading = false;
        state.isLoggedIn = false;
      });

    builder
      .addCase(getUserById.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(getUserById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });

    builder
      .addCase(login.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

      builder
      .addCase(logout.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = false;
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = AuthSlice.actions;

export default AuthSlice.reducer;
