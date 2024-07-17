import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { axiosGET, axiosPOST } from "../../services/axios.services";

export const signup = createAsyncThunk(
  "auth/signup",
  async (user, { rejectWithValue }) => {
    try {
      const res = await axiosPOST("/register", user);
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const currUser = createAsyncThunk("auth/currUser", async () => {
  const res = await axiosGET("/currUser");
  return res.success;
});

export const getUserById = createAsyncThunk("auth/getUserById", async (id) => {
  const res = await axiosGET(`/user/${id}`);
  return res.user;
});

export const logout = createAsyncThunk("users/logout", async () => {
  const res = await axiosGET("/logout");
  return res.success;
});

export const login = createAsyncThunk(
  "auth/login",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosPOST("/login", data);
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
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
    errors: [],
    isLoggedIn: false,
  },
  reducers: {
    clearError: (state) => {
      state.error = false;
      state.errors = [];
    },
    setLoggedIn: (state) => {
      state.isLoggedIn = true;
    },
    removeUser: (state) => {
      state.user = {};
      state.isLoggedIn = false;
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
      })
      .addCase(signup.rejected, (state, action) => {
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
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

        state.user = action.payload.data;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
      });

    builder
      .addCase(logout.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(logout.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = false;
        state.user = {};
        state.users = [];
      })
      .addCase(logout.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setLoggedIn, removeUser } = AuthSlice.actions;

export default AuthSlice.reducer;
