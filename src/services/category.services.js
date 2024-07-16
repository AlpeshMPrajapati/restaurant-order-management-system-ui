import { axiosGET } from "./axios.services";


export const getCategoryById = async (id)=>{
  try {
    const res = await axiosGET(`/categories/${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
}