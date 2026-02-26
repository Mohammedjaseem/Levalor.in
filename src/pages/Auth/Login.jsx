import { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { hideLoading, showLoading } from "../../features/design/alertSlice";
import { userActions } from "../../features/auth/userSlice";
import { adminPath, userPath } from "../../routes/routeConfig";
import AuthLayout from "../../components/layout/AuthLayout";
import { userLogin } from "../../services/authService";
import organization from "../../constants/organizations";
import { allowedIdsSet } from "../../constants/presetValues";
import { selectIsDarkTheme } from "../../features/design/themeSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isDarkTheme = useSelector(selectIsDarkTheme);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "" });
  const [isLoading, setIsLoading] = useState(false);

  const validateForm = () => {
    let valid = true;
    const newErrors = { email: "", password: "" };

    if (!email) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
      valid = false;
    }

    if (!password) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const onFinish = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      dispatch(showLoading());

      const lowercasedEmail = email.toLowerCase();
      const requestData = { username: lowercasedEmail, password };

      const loginResponse = await userLogin(requestData);

      if (loginResponse.data.status) {
        if (loginResponse.data.token) {
          console.log("Login successful, storing token...");

          localStorage.setItem("userToken", loginResponse.data.token);
          dispatch(userActions.userLogin());

          if (
            loginResponse.data.org_id === organization.LHE ||
            allowedIdsSet.has(loginResponse.data.id)
          ) {
            try {
              // const userResponse = await getUser();
              // console.log("User profile fetched successfully:", userResponse);

              // const encodedUserData = btoa(JSON.stringify(userResponse.data));
              // localStorage.setItem("userData", encodedUserData);

              if (loginResponse.data.profile_type) {
                console.log(
                  "User has a profile type, navigating to dashboard..."
                );

                toast.success("Logged In Successfully");
                navigate(adminPath.home);
              } else {
                toast.success(
                  "Logged In Successfully, Set up profile to continue"
                );
                navigate(userPath.staffProfile);
              }
            } catch (profileError) {
              console.error("Profile fetch failed:", profileError);
              const encodedUserData = btoa(JSON.stringify(loginResponse.data));
              localStorage.setItem("userData", encodedUserData);
              navigate(adminPath.home);
            }
          } else {
            toast.error("Organization not authorized.");
          }
        }
      } else {
        toast.error(loginResponse.data.message || "Unknown Error");
      }
    } catch (error) {
      console.error("Error during Login:", error);
      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else if (error.response?.data?.non_field_errors) {
        toast.error(error.response.data.non_field_errors[0]);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      dispatch(hideLoading());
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
            Welcome Back
          </motion.h2>
          <p className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Login to access your account
          </p>
        </div>

        <form onSubmit={onFinish} className="space-y-6">
          <div>
            <div className="relative">
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
                  email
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
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>
          </div>

          <div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                  password
                    ? `text-xs -translate-y-5 ${
                        isDarkTheme
                          ? "bg-gray-700 text-blue-400"
                          : "bg-white text-blue-500"
                      }`
                    : `${
                        isDarkTheme
                          ? "text-gray-400 peer-focus:text-blue-400"
                          : "text-gray-500 peer-focus:text-blue-500"
                      } peer-focus:text-xs peer-focus:-translate-y-5 ${
                        isDarkTheme
                          ? "peer-focus:bg-gray-700"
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
                <p className="mt-1 text-sm text-red-500">{errors.password}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end">
            <div className="text-sm">
              <Link
                to={userPath.forgotPassword}
                className={`font-medium ${
                  isDarkTheme
                    ? "text-blue-400 hover:text-blue-300"
                    : "text-blue-600 hover:text-blue-500"
                } transition-colors`}
              >
                Forgot password?
              </Link>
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
                Signing in...
              </div>
            ) : (
              "Login"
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
                Don't have an account?
              </span>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              to={userPath.register}
              className={`inline-flex items-center font-medium ${
                isDarkTheme
                  ? "text-blue-400 hover:text-blue-300"
                  : "text-blue-600 hover:text-blue-500"
              } transition-colors`}
            >
              <span>Create account</span>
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

export default Login;
