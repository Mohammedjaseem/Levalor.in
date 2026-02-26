import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import {
  selectIsDarkTheme,
  toggleTheme,
} from "../../features/design/themeSlice";
import logoLight from "../../assets/images/logo.png";

function AuthLayout({ children }) {
  const isDarkTheme = useSelector(selectIsDarkTheme);
  const dispatch = useDispatch();

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-all duration-500 ${
        isDarkTheme
          ? "bg-gradient-to-br from-gray-900 via-purple-900 to-gray-800"
          : "bg-gradient-to-br from-blue-400 via-purple-300 to-pink-200"
      }`}
    >
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className={`absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${
            isDarkTheme ? "bg-purple-500" : "bg-white"
          }`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className={`absolute -bottom-40 -left-40 w-80 h-80 rounded-full blur-3xl opacity-20 ${
            isDarkTheme ? "bg-blue-500" : "bg-yellow-200"
          }`}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.2, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`w-full max-w-lg relative z-10 ${
          isDarkTheme ? "text-white" : "text-gray-800"
        }`}
      >
        {/* Main card with glass morphism effect */}
        <div
          className={`backdrop-blur-lg rounded-3xl shadow-2xl border ${
            isDarkTheme
              ? "bg-gray-800/70 border-gray-700/50"
              : "bg-white/70 border-white/50"
          }`}
        >
          {/* Header section with enhanced design */}
          <div className="p-8 pb-6">
            <div className="flex justify-between items-center mb-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center space-x-3"
              >
                <div className="flex items-center">
                  <img
                    src={logoLight}
                    alt="Company Logo"
                    className="h-10 logo-image"
                  />
                </div>
              </motion.div>

              {/* Enhanced theme toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => dispatch(toggleTheme())}
                className={`p-3 rounded-xl shadow-lg transition-all duration-300 ${
                  isDarkTheme
                    ? "bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600/50"
                    : "bg-white/50 hover:bg-white/80 border border-white/50"
                }`}
                aria-label="Toggle theme"
              >
                <motion.div
                  key={isDarkTheme ? "dark" : "light"}
                  initial={{ rotate: -180, scale: 0 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {isDarkTheme ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-yellow-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                      />
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-6 w-6 text-purple-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                      />
                    </svg>
                  )}
                </motion.div>
              </motion.button>
            </div>

            {/* Decorative line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className={`h-0.5 rounded-full bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-60`}
            />
          </div>

          {/* Content area */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="px-8 pb-8"
          >
            {children}
          </motion.div>
        </div>

        {/* Additional decorative elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className={`text-center mt-6 text-sm ${
            isDarkTheme ? "text-gray-400" : "text-gray-600"
          }`}
        >
          <p>Secure • Reliable • Fast</p>
        </motion.div>
      </motion.div>
    </div>
  );
}

AuthLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AuthLayout;
