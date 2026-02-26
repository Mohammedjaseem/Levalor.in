import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { verifyEmail } from "../../services/authService";
import organization from "../../constants/organizations";
import AuthLayout from "../../components/layout/AuthLayout";
import { selectIsDarkTheme } from "../../features/design/themeSlice";
import { useSelector } from "react-redux";
import { userPath } from "../../routes/routeConfig";

function Register() {
  const navigate = useNavigate();
  const isDarkTheme = useSelector(selectIsDarkTheme);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: {
      email: "",
      org: organization.LHE,
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);

      // Convert email to lowercase
      const lowercasedEmail = data.email.toLowerCase();
      const requestData = { ...data, email_address: lowercasedEmail };

      // First verify email
      const verificationResponse = await verifyEmail(requestData);

      if (verificationResponse.data.Emailed) {
        toast.success("OTP sent successfully. Please verify your email.");
        navigate(userPath.registerOTP, {
          state: { registrationData: requestData },
        });
      } else {
        toast.error(verificationResponse.data.message || "Failed to send OTP");
      }
    } catch (error) {
      console.error("Error during registration:", error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong during registration");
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
            Create Account
          </motion.h2>
          <p className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Register to get started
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
                  onChange: (e) => {
                    e.target.value = e.target.value.trim();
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

          <div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="off"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 8, message: "Password is too short" },
                  maxLength: { value: 20, message: "Password is too long" },
                })}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.password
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
                htmlFor="password"
                className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                  watch("password")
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
                Password
              </label>
              <button
                type="button"
                className="absolute right-3 top-3.5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                )}
              </button>
              {errors.password && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                autoComplete="off"
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === watch("password") || "Passwords do not match",
                  minLength: { value: 8, message: "Password is too short" },
                  maxLength: { value: 20, message: "Password is too long" },
                })}
                className={`w-full px-4 py-3 rounded-lg border ${
                  errors.confirmPassword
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
                htmlFor="confirmPassword"
                className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                  watch("confirmPassword")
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
                Confirm Password
              </label>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>
          </div>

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
                Registering...
              </div>
            ) : (
              "Register"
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
                Already have an account?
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
              <span>Login</span>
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
}

export default Register;
