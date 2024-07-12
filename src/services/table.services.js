import { axiosGET } from "./axios.services";

export const getTableDetailsById = async (id) => {
  try {
    const res = await axiosGET(`/tables/${id}`);
    return res.data;
  } catch (error) {
    return error?.message;
  }
};
