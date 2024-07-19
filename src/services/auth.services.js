import { axiosPOST } from "./axios.services";

export const signup = async (user) => {
  try {
    const res = await axiosPOST("/register", user);
    return res;
  } catch (error) {
    return error;
  }
};

export const sendLink = async (email) => {
  try {
    const res = await axiosPOST("/forgot-password", email);
    return res;
  } catch (error) {
    return error;
  }
};

export const resetPassword = async (key,data) => {
  try {
    const res = await axiosPOST(`/reset-password?token=${key}`, data);
    return res;
  } catch (error) {
    return error;
  }
};
