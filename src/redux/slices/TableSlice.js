import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Thunks for fetching, creating, updating, and deleting tables
export const fetchTables = createAsyncThunk("tables/fetchTables", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get("/tables");
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const fetchTableById = createAsyncThunk("tables/fetchTableById", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.get(`/tables/${id}`);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const createTable = createAsyncThunk("tables/createTable", async (table, { rejectWithValue }) => {
  try {
    console.log(table)
    const res = await axios.post("/tables", table);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const updateTable = createAsyncThunk("tables/updateTable", async ({ id, data }, { rejectWithValue }) => {
  try {
    const res = await axios.put(`/tables/${id}`, data);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

export const deleteTable = createAsyncThunk("tables/deleteTable", async (id, { rejectWithValue }) => {
  try {
    const res = await axios.delete(`/tables/${id}`);
    return res.data.data;
  } catch (error) {
    return rejectWithValue(
      error?.response?.data?.message || error?.response?.data?.messages
    );
  }
});

// Initial state
const initialState = {
  tables: [],
  table: null,
  loading: false,
  error: null,
};

// Table slice
const tableSlice = createSlice({
  name: "tables",
  initialState,
  reducers: {
    clearTableError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTables.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTables.fulfilled, (state, action) => {
        state.loading = false;
        state.tables = action.payload;
      })
      .addCase(fetchTables.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchTableById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTableById.fulfilled, (state, action) => {
        state.loading = false;
        state.table = action.payload;
      })
      .addCase(fetchTableById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createTable.fulfilled, (state, action) => {
        state.loading = false;
        state.tables.push(action.payload);
      })
      .addCase(createTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateTable.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.tables.findIndex((table) => table.id === action.payload.id);
        if (index !== -1) {
          state.tables[index] = action.payload;
        }
      })
      .addCase(updateTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(deleteTable.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTable.fulfilled, (state, action) => {
        state.loading = false;
        state.tables = state.tables.filter((table) => table.id !== action.meta.arg);
      })
      .addCase(deleteTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTableError } = tableSlice.actions;

export default tableSlice.reducer;
