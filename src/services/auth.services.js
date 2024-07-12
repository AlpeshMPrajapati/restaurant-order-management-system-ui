import { axiosPOST } from "./axios.services";

export const signup = async (user) => {
  try {
    const res = await axiosPOST("/register", user);
    return res;
  } catch (error) {
    return error.message;
  }
};
