import axios from "axios";
import { logoutUser } from "../redux/slices/AuthSlice";

const axiosInstance = axios.create({
  baseURL: "http://192.168.22.79:8000",
  withCredentials: true,
});

export const setupAxios = (store) => {
  // requrest intersaptor
  axiosInstance.interceptors.request.use(
    (config) => {
      const token =
        localStorage?.getItem("token") || store.getState().auth.user.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      Promise.reject(error);
    }
  );

  // response interceptor
  axiosInstance.interceptors.response.use(
    (res) => res,
    (err) => {
      const statusCode = err.response.status;
      if (statusCode === 401) {
        store.dispatch(logoutUser());
      }
      throw err;
    }
  );
};

// create common axios call
export const axiosGET = async (endpoint) => {
  try {
    const response = await axiosInstance.get(endpoint);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const axiosPOST = async (endpoint, data) => {
  try {
    const response = await axiosInstance.post(endpoint, data);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const axiosPUT = async (endpoint, data) => {
  try {
    const response = await axiosInstance.put(endpoint, data);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const axiosDELETE = async (endpoint) => {
  try {
    const response = await axiosInstance.delete(endpoint);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const axiosPATCH = async (endpoint, data) => {
  try {
    const response = await axiosInstance.patch(endpoint, data);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const axiosCUSTOM = async (endpoint, method = "GET", data = {}) => {
  try {
    const response = await axiosInstance({ method, url: endpoint, data });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
