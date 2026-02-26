import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtp } from "../../services/authService";
import toast from "react-hot-toast";
import AuthLayout from "../../components/layout/AuthLayout";
import { selectIsDarkTheme } from "../../features/design/themeSlice";
import { useSelector } from "react-redux";
import { userPath } from "../../routes/routeConfig";

const ResetOTP = () => {
  const [otp, setOtp] = useState(new Array(4).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const isDarkTheme = useSelector(selectIsDarkTheme);

  const navigate = useNavigate();
  const location = useLocation();
  const email_address = location.state?.email || "";

  const handleChange = (element, index) => {
    if (isNaN(element.value)) return false;

    const updatedOtp = [
      ...otp.map((d, ind) => (ind === index ? element.value : d)),
    ];
    setOtp(updatedOtp);

    if (element.nextSibling && element.value !== "") {
      element.nextSibling.focus();
    }
  };

  const handleOtpVerification = async () => {
    const otpValue = otp.join("");

    if (otpValue.length !== 4) {
      setError("Please enter a complete 4-digit OTP");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await verifyOtp({
        otp: otpValue,
        email_address,
      });

      if (response.data.status) {
        toast.success("OTP verified successfully!");
        navigate(userPath.resetPassword, {
          state: { email_address, otp: otpValue },
        });
      } else {
        setError(response.data.message || "OTP verification failed");
      }
    } catch (error) {
      console.error("Error during OTP verification:", error);
      if (error.response?.data?.email?.[0]) {
        setError(error.response.data.email[0]);
      } else if (error.response?.data?.message) {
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
            Verify Your Email
          </motion.h2>
          <p className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            We've sent a 4-digit code to {email_address || "your email"}
          </p>
        </div>

        <div className="space-y-6">
          <div className="flex justify-center gap-4">
            {otp.map((data, index) => (
              <div key={index} className="relative">
                <input
                  type="text"
                  value={data}
                  onChange={(e) => handleChange(e.target, index)}
                  onFocus={(e) => e.target.select()}
                  maxLength={1}
                  className={`w-14 h-14 text-center text-2xl font-bold rounded-lg border ${
                    error
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all`}
                />
                {index === otp.length - 1 ? null : (
                  <span
                    className={`absolute right-[-16px] top-1/2 transform -translate-y-1/2 ${
                      isDarkTheme ? "text-gray-500" : "text-gray-300"
                    }`}
                  >
                    -
                  </span>
                )}
              </div>
            ))}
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
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleOtpVerification}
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
                Verifying...
              </div>
            ) : (
              "Verify OTP"
            )}
          </motion.button>

          {/* <div className="mt-6 text-center">
            <p
              className={`text-sm ${
                isDarkTheme ? "text-gray-400" : "text-gray-600"
              }`}
            >
              Didn't receive the code?{" "}
              <button
                type="button"
                className={`font-medium ${
                  isDarkTheme
                    ? "text-blue-400 hover:text-blue-300"
                    : "text-blue-600 hover:text-blue-500"
                } transition-colors`}
                onClick={() => toast("Resending OTP...")}
              >
                Resend
              </button>
            </p>
          </div> */}
        </div>

        <div className="mt-10">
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
                Having trouble?
              </span>
            </div>
          </div>

          <div className="mt-4 text-center">
            <p
              className={`text-xs ${
                isDarkTheme ? "text-gray-500" : "text-gray-400"
              }`}
            >
              Check your spam folder or contact support if you don't receive the
              OTP within 5 minutes
            </p>
          </div>
        </div>
      </motion.div>
    </AuthLayout>
  );
};

export default ResetOTP;
