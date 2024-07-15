import { axiosGET } from "./axios.services";

export const getTypesByItemId = async (id) => {
  try {
    const res = await axiosGET(`/types?itemId=${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getTypes = async () => {
  try {
    const res = await axiosGET("/types/all");
    return res;
  } catch (error) {
    return error.message;
  }
};

export const getTypeById = async (id) => {
  try {
    const res = await axiosGET(`/types/${id}`);
    return res;
  } catch (error) {
    return error.message;
  }
};
