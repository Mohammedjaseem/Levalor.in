import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import { ConfigProvider, theme } from "antd";
import { selectIsDarkTheme } from "../../features/design/themeSlice";
import { useEffect } from "react";

function ThemeProvider({ children }) {
  const isDarkTheme = useSelector(selectIsDarkTheme);

  useEffect(() => {
    // Add or remove dark class from root element based on theme
    if (isDarkTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkTheme]);

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#00adef", // Brand Blue
          colorSuccess: "#35ac76", // Success Green
          colorWarning: "#ff9800", // Warning Orange
          colorError: "#f44336", // Error Red
          colorInfo: "#2196f3", // Info Blue
          fontFamily: "Inter, sans-serif",
        },
        algorithm: isDarkTheme ? theme.darkAlgorithm : theme.lightAlgorithm,
      }}
    >
      <div
        className={`min-h-screen transition-colors duration-300 ${
          isDarkTheme
            ? "bg-slate-900 text-slate-100"
            : "bg-white text-slate-900"
        }`}
      >
        {children}
      </div>
    </ConfigProvider>
  );
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ThemeProvider;
