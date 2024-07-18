import { axiosGET } from "./axios.services";

export const getCategoryItemById = async (id) => {
  try {
    const res = await axiosGET(`/category-items/${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getCategories = async () => {
  try {
    const res = await axiosGET("/categories");
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getCategoryItems = async () => {
  try {
    const res = await axiosGET("/category-items");
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getProducts = async (searchTerm) => {
  try {
    const res = await axiosGET(`/category-items/product?search=${searchTerm}`);
    return res.data;
  } catch (error) {
    return error.message;
  }
};
