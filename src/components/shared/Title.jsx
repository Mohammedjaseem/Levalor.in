import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  selectIsDarkTheme,
  toggleTheme,
} from "../../features/design/themeSlice";
import Switcher from "./Switcher";

function Title({ children }) {

  return (
    <motion.div
      className="bg-primary text-white sticky top-0 z-20 shadow-black shadow-md rounded-b-2xl h-14 flex justify-center px-4 mb-3"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="flex justify-between w-full container items-center">
        {children}
      </div>
    </motion.div>
  );
}

Title.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Title;
