import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { forgotPassword } from "../../services/authService";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import { selectIsDarkTheme } from "../../features/design/themeSlice";
import { useSelector } from "react-redux";
import { userPath } from "../../routes/routeConfig";

const ForgotPassword = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const isDarkTheme = useSelector(selectIsDarkTheme);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setError(null);
      const lowercasedEmail = data.email.toLowerCase();
      const formData = new FormData();
      formData.append("email_address", lowercasedEmail);

      setIsLoading(true);
      const response = await forgotPassword(formData);

      if (response.data.status && response.data.Emailed) {
        toast.success("OTP sent successfully! Please check your email");
        navigate(userPath.resetOTP, {
          state: { email: lowercasedEmail },
        });
      } else {
        setError(response.data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error during forgot password:", error);
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-md mx-auto"
      >
        <div className="text-center mb-8">
          <motion.h2
            className={`text-3xl font-bold mb-2 ${
              isDarkTheme ? "text-white" : "text-gray-800"
            }`}
            initial={{ y: -20 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Forgot Password?
          </motion.h2>
          <p className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Enter your email to receive a password reset OTP
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <div className="relative">
              <input
                id="email"
                type="email"
                autoComplete="off"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i,
                    message: "Invalid email address",
                  },
                })}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.email
                    ? "border-red-500"
                    : isDarkTheme
                    ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                    : "border-gray-300 bg-white focus:border-blue-400"
                } focus:outline-none focus:ring-2 ${
                  isDarkTheme
                    ? "focus:ring-blue-500/30"
                    : "focus:ring-blue-400/30"
                } transition-all peer`}
                placeholder=" "
              />
              <label
                htmlFor="email"
                className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                  watch("email")
                    ? `text-xs -translate-y-5 ${
                        isDarkTheme
                          ? "bg-gray-800 text-blue-400"
                          : "bg-white text-blue-500"
                      }`
                    : `${
                        isDarkTheme
                          ? "text-gray-400 peer-focus:text-blue-400"
                          : "text-gray-500 peer-focus:text-blue-500"
                      } peer-focus:text-xs peer-focus:-translate-y-5 ${
                        isDarkTheme
                          ? "peer-focus:bg-gray-800"
                          : "peer-focus:bg-white"
                      }`
                }`}
              >
                Email Address
              </label>
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-red-500 text-sm"
            >
              {error}
            </motion.div>
          )}

          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 ${
              isDarkTheme
                ? "focus:ring-offset-gray-800"
                : "focus:ring-offset-white"
            } transition-all shadow-lg relative`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <svg
                  className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                Sending OTP...
              </div>
            ) : (
              "Submit"
            )}
          </motion.button>
        </form>

        <div className="mt-8">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div
                className={`w-full border-t ${
                  isDarkTheme ? "border-gray-700" : "border-gray-300"
                }`}
              ></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span
                className={`px-2 ${
                  isDarkTheme
                    ? "bg-gray-800 text-gray-400"
                    : "bg-white text-gray-500"
                }`}
              >
                Remember your password?
              </span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/login"
              className={`inline-flex items-center font-medium ${
                isDarkTheme
                  ? "text-blue-400 hover:text-blue-300"
                  : "text-blue-600 hover:text-blue-500"
              } transition-colors`}
            >
              <span>Login instead</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="ml-1 h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ForgotPassword;
