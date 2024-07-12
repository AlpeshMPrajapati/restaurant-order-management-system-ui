import { axiosGET } from "./axios.services";

export const getOrderById = async (id) => {
  try {
    const res = await axiosGET(`/orders/${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};
