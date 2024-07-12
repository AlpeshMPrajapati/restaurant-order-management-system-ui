import { axiosGET } from "./axios.services";


export const getCategoryItemById = async (id) => {
  const res = await axiosGET(`/category-items/${id}`);
  return res.data;
};
