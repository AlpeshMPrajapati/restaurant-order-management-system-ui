import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  axiosDELETE,
  axiosGET,
  axiosPOST,
  axiosPUT,
} from "../../services/axios.services";
import { getTypes } from "../../services/types.service";

export const createType = createAsyncThunk(
  "type/createType",
  async (user, { rejectWithValue }) => {
    try {
      const res = await axiosPOST("/types", user);
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const updateType = createAsyncThunk(
  "type/updateType",
  async (details, { rejectWithValue }) => {
    try {
      console.log(details);
      const res = await axiosPUT(`/types/${details.id}`, {
        type: details.data,
      });
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const getAllTypes = createAsyncThunk(
  "type/getAllTypes",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getTypes();
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

export const deleteType = createAsyncThunk(
  "type/deleteType",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosDELETE(`/types/${id}`);
      return res;
    } catch (error) {
      return rejectWithValue(error?.message || error?.messages);
    }
  }
);

const TypeSlice = createSlice({
  name: "types",
  initialState: {
    types: [],
    type: {},
    loading: false,
    error: false,
    errors: [],
  },
  reducers: {
    clearError: (state) => {
      state.error = false;
      state.errors = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createType.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(createType.fulfilled, (state, action) => {
        state.loading = false;
        state.types.push(action.payload);
      })
      .addCase(createType.rejected, (state, action) => {
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
        state.loading = false;
      })
      .addCase(getAllTypes.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getAllTypes.fulfilled, (state, action) => {
        state.loading = false;
        console.log(action.payload);
        state.types = action.payload.data;
      })
      .addCase(getAllTypes.rejected, (state, action) => {
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
        state.loading = false;
      })
      .addCase(updateType.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(updateType.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.types.findIndex(
          (type) => type.id === action.payload.id
        );
        if (index !== -1) {
          state.types[index] = action.payload;
        }
      })
      .addCase(updateType.rejected, (state, action) => {
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
        state.loading = false;
      })
      .addCase(deleteType.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(deleteType.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.types.findIndex(
          (type) => type.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems.splice(index, 1);
        }
      })
      .addCase(deleteType.rejected, (state, action) => {
        if (action.payload?.length && Array.isArray(action.payload)) {
          state.errors = action.payload;
        } else {
          state.error = action.payload;
        }
        state.loading = false;
      });
  },
});

export const { clearError } = TypeSlice.actions;

export default TypeSlice.reducer;
