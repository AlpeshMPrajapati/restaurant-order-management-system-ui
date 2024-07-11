import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getMenuItems = createAsyncThunk("menu/getMenuItems", async () => {
  const res = await axios.get("/categories");
  return res.data.data;
});
export const getAllCategoryItems = createAsyncThunk("menu/getAllCategoryItems", async () => {
  const res = await axios.get("/category-items");
  return res.data.data;
});

export const getTopItems = createAsyncThunk("menu/getTopItems", async () => {
  const res = await axios.get("/category-items/topItem");
  return res.data.data;
});

export const getMenuItemById = createAsyncThunk(
  "menu/getMenuItemById",
  async (id) => {
    const res = await axios.get(`/category-items/${id}`);
    return res.data.data;
  }
);

export const createMenuItem = createAsyncThunk(
  "menu/createMenuItem",
  async (menuItem, { rejectWithValue }) => {
    try {
      const res = await axios.post("/categories", menuItem);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const createCategoryItem = createAsyncThunk(
  "menu/createCategoryItem",
  async (categoryItem, { rejectWithValue }) => {
    try {
      console.log(categoryItem)
      const res = await axios.post("/category-items", categoryItem);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const updateCategoryItem = createAsyncThunk(
  "menu/updateCategoryItem",
  async (categoryItem, { rejectWithValue }) => {
    try {
      const res = await axios.put(
        `/category-items/${categoryItem.id}`,
        categoryItem.data
      );
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const updateMenuItem = createAsyncThunk(
  "menu/updateMenuItem",
  async (menuItem, { rejectWithValue }) => {
    try {
      const res = await axios.put(`/categories/${menuItem.id}`, menuItem);
      return res.data.data;
    } catch (error) {
      return rejectWithValue(
        error?.response?.data?.message || error?.response?.data?.messages
      );
    }
  }
);

export const deleteMenuItem = createAsyncThunk(
  "menu/deleteMenuItem",
  async (id) => {
    const res = await axios.delete(`/categories/${id}`);
    return res.data;
  }
);

export const deleteCategoryItem = createAsyncThunk(
  "menu/deleteCategoryItem",
  async (id) => {
    const res = await axios.delete(`/category-items/${id}`);
    return res.data;
  }
);

const MenuSlice = createSlice({
  name: "menu",
  initialState: {
    menuItems: [],
    categoryItems: [],
    categoryItem: {},
    menuItem: {},
    loading: false,
    error: false,
  },
  reducers: {
    clearError: (state) => {
      state.error = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getMenuItems.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getMenuItems.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItems = action.payload;
      })
      .addCase(getMenuItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(getAllCategoryItems.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getAllCategoryItems.fulfilled, (state, action) => {
        state.loading = false;
        state.categoryItems = action.payload;
      })
      .addCase(getAllCategoryItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(getTopItems.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getTopItems.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItems = action.payload;
      })
      .addCase(getTopItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(getMenuItemById.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getMenuItemById.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItem = action.payload;
      })
      .addCase(getMenuItemById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(createMenuItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(createMenuItem.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItems.push(action.payload);
      })
      .addCase(createMenuItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(updateMenuItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(updateMenuItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.menuItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems[index] = action.payload;
        }
      })
      .addCase(updateMenuItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(deleteMenuItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(deleteMenuItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.menuItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems.splice(index, 1);
        }
      })
      .addCase(deleteMenuItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    builder
      .addCase(deleteCategoryItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(deleteCategoryItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.categoryItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.categoryItems.splice(index, 1);
        }
      })
      .addCase(deleteCategoryItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    builder
      .addCase(createCategoryItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(createCategoryItem.fulfilled, (state, action) => {
        state.loading = false;
        const payload = {
          ...action.payload.newMenuItem,
          url: action.payload.imageUrl,
        };
        state.categoryItems.push(payload);
      })
      .addCase(createCategoryItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(updateCategoryItem.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(updateCategoryItem.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.menuItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems[index] = action.payload;
        }
      })
      .addCase(updateCategoryItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError } = MenuSlice.actions;

export default MenuSlice.reducer;
