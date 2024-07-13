import { axiosGET } from "./axios.services";

export const getOrderById = async (id) => {
  try {
    const res = await axiosGET(`/orders/${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getOrdersForUser = async (userId)=>{
  try {
    const res = await axiosGET(`/orders/user/${userId}`)
    return res;
  } catch (error) {
    return error.message
  }
}

export const getOrderDetails  = async (orderId)=>{
  try {
    const res = await axiosGET(`/orders/${orderId}`);
    return res;
  } catch (error) {
    return error.message
  }
}