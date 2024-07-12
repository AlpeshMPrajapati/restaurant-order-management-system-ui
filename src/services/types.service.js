import { axiosGET } from "./axios.services";

export const getTypesByItemId = async (id) => {
  try {
    const res = await axiosGET(`/types?itemId=${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};
