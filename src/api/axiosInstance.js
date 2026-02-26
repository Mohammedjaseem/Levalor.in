import axios from "axios";
import { BASE_URL } from "../constants/presetValues";

const axiosConfig = {
  baseURL: BASE_URL,
  timeout: 10000,
  timeoutErrorMessage: "Request Timeout, Please Try Again",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
};

const publicAxiosInstance = axios.create(axiosConfig);
const userAxiosInstance = axios.create(axiosConfig);

userAxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("userToken");
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export { publicAxiosInstance, userAxiosInstance };
