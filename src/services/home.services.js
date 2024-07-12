import { axiosGET } from "./axios.services";

export const getTop4Items = async () => {
  const res = await axiosGET("/category-items/topItem");
  return res;
};
