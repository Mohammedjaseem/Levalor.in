import { userAxiosInstance } from "../api/axiosInstance";

//? ============================================= Authorization =============================================

export const userLogin = (values) => {
  return userAxiosInstance.post(
    "/custom_users/api/login-connect-df47d265-8086-40ca-500023-2d2Jassy78yo3d/",
    values
  );
};

export const userRegister = (values) => {
  return userAxiosInstance.post(
    "/custom_users/api/register-connect-df47d265-598c-40ca-86ec-2d28d3b7883d/",
    values
  );
};

export const verifyEmail = (values) => {
  return userAxiosInstance.post("/custom_users/api/verify_email/", values);
};

export const forgotPassword = (values) => {
  return userAxiosInstance.post("/custom_users/api/forgot_password/", values);
};

export const verifyOtp = (values) => {
  return userAxiosInstance.post("/custom_users/api/verify_otp/", values);
};

export const resetPassword = (values) => {
  return userAxiosInstance.post("/custom_users/api/reset_password/", values);
};
