import { axiosDELETE, axiosGET, axiosPUT } from "./axios.services";

export const getOrderById = async (id) => {
  try {
    const res = await axiosGET(`/orders/${id}`);
    return res;
  } catch (error) {
    return error;
  }
};

export const getOrders = async (search) => {
  try {
    const res = await axiosGET(`/orders/order?search=${search}`);
    return res.data;
  } catch (error) {
    console.log(error)
    return error;
  }
};

export const getOrdersForUser = async (userId)=>{
  try {
    const res = await axiosGET(`/orders/user/${userId}`)
    return res;
  } catch (error) {
    return error
  }
}

export const getOrderDetails  = async (orderId)=>{
  try {
    const res = await axiosGET(`/orders/${orderId}`);
    return res;
  } catch (error) {
    return error
  }
}

export const updateOrder = async (orderId, orderDetails) => {
  try {
    const res = await axiosPUT(`/orders/${orderId}`, orderDetails);
    return res;
  } catch (error) {
    return error.message;
  }
};

export const deleteOrder = async (orderId)=>{
  try {
    const res = await axiosDELETE(`/orders/${orderId}`);
    return res;
  } catch (error) {
    return error.message
  }
}