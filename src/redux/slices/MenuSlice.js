import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  axiosDELETE,
  axiosGET,
  axiosPOST,
  axiosPUT,
} from "../../services/axios.services";

export const getAllCategoryItems = createAsyncThunk(
  "menu/getAllCategoryItems",
  async () => {
    const res = await axiosGET("/category-items");
    return res.data;
  }
);

export const getTopItems = createAsyncThunk("menu/getTopItems", async () => {
  const res = await axiosGET("/category-items/topItem");
  return res.data;
});

export const createCategoryItem = createAsyncThunk(
  "menu/createCategoryItem",
  async (categoryItem, { rejectWithValue }) => {
    try {
      console.log(categoryItem);
      const res = await axiosPOST("/category-items", categoryItem);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.message || error?.messages
      );
    }
  }
);

export const updateCategoryItem = createAsyncThunk(
  "menu/updateCategoryItem",
  async (categoryItem, { rejectWithValue }) => {
    try {
      const res = await axiosPUT(
        `/category-items/${categoryItem.id}`,
        categoryItem.data
      );
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.message || error?.messages
      );
    }
  }
);

export const getAllCategories = createAsyncThunk("menu/getAllCategories", async () => {
  const res = await axiosGET("/categories");
  return res.data;
});

export const createCategory = createAsyncThunk(
  "menu/createCategory",
  async (data, { rejectWithValue }) => {
    try {
      const res = await axiosPOST("/categories", data);
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.message || error?.messages
      );
    }
  }
);

export const updateCategory = createAsyncThunk(
  "menu/updateCategory",
  async (menuItem, { rejectWithValue }) => {
    try {
      const res = await axiosPUT(`/categories/${menuItem.id}`, {name:menuItem.data});
      return res.data;
    } catch (error) {
      return rejectWithValue(
        error?.message || error?.messages
      );
    }
  }
);

export const deleteCategory = createAsyncThunk(
  "menu/deleteCategory",
  async (id) => {
    const res = await axiosDELETE(`/categories/${id}`);
    return res;
  }
);

export const deleteCategoryItem = createAsyncThunk(
  "menu/deleteCategoryItem",
  async (id) => {
    const res = await axiosDELETE(`/category-items/${id}`);
    return res;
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
      .addCase(getAllCategories.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(getAllCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItems = action.payload;
      })
      .addCase(getAllCategories.rejected, (state, action) => {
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
      .addCase(createCategory.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.menuItems.push(action.payload);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(updateCategory.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.menuItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems[index] = action.payload;
        }
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(deleteCategory.pending, (state, action) => {
        state.error = false;
        state.loading = true;
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.menuItems.findIndex(
          (menuItem) => menuItem.id === action.payload.id
        );
        if (index !== -1) {
          state.menuItems.splice(index, 1);
        }
      })
      .addCase(deleteCategory.rejected, (state, action) => {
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
