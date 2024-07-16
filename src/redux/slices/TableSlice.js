import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  axiosDELETE,
  axiosGET,
  axiosPOST,
  axiosPUT,
} from "../../services/axios.services";

// Thunks for fetching, creating, updating, and deleting tables
export const fetchTables = createAsyncThunk(
  "tables/fetchTables",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axiosGET("/tables");
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const fetchTableById = createAsyncThunk(
  "tables/fetchTableById",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosGET(`/tables/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const createTable = createAsyncThunk(
  "tables/createTable",
  async (table, { rejectWithValue }) => {
    try {
      console.log(table);
      const res = await axiosPOST("/tables", table);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const updateTable = createAsyncThunk(
  "tables/updateTable",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const res = await axiosPUT(`/tables/${id}`, data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const deleteTable = createAsyncThunk(
  "tables/deleteTable",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axiosDELETE(`/tables/${id}`);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

// Initial state
const initialState = {
  tables: [],
  table: null,
  availableTables: [],
  loading: false,
  error: null,
};

// Table slice
const TableSlice = createSlice({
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
        state.availableTables = action.payload.filter(
          (table) => table.is_available === true
        );
        console.log(action.payload)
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
        const index = state.tables.findIndex(
          (table) => table.id === action.payload.id
        );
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
        state.tables = state.tables.filter(
          (table) => table.id !== action.meta.arg
        );
      })
      .addCase(deleteTable.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearTableError } = TableSlice.actions;

export default TableSlice.reducer;
