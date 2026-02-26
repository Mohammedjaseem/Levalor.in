import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { MdClose } from "react-icons/md";
import { HiMenuAlt2 } from "react-icons/hi";
import { Phone, Language } from "@mui/icons-material";
import { adminPath, userPath } from "../../routes/routeConfig";
import { motion, AnimatePresence } from "framer-motion";
import iconImage from "../../assets/images/icon.png";
import logoImage from "../../assets/images/logo.png";
import ThemeSwitcher from "../shared/ThemeSwitcher";

const BookingHeader = () => {
  const [showMenu, setShowMenu] = useState(true);
  const [sidenav, setSidenav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setShowMenu(false);
      } else {
        setShowMenu(true);
        setSidenav(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (sidenav) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.position = "";
      document.body.style.width = "";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [sidenav]);

  // Navigation items specific for booking pages
  const bookingNavItems = [
    { label: "Home", link: adminPath.home },
    { label: "Properties", link: userPath.booking },
    { label: "Le'valor Edappal", link: userPath.booking + "/15" }, // orgId for LHE
  ];

  // Handle navigation to specific property
  const handlePropertyClick = (property) => {
    if (property.link.includes("/15")) {
      navigate(property.link);
    } else {
      navigate(property.link);
    }
  };

  return (
    <>
      {/* Top Bar - Same as original */}
      <div
        className={`bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2 transition-all duration-300 ${
          isScrolled ? "hidden" : "block"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone sx={{ fontSize: 16 }} />
              <span>+91 8089 0909 69</span>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <span>⭐ Experience Luxury Hospitality</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 hover:text-yellow-400 transition-colors">
              <Language sx={{ fontSize: 16 }} />
              <span>EN</span>
            </button>
            <div className="w-px h-4 bg-white/20"></div>
            <Link
              to={userPath.login}
              className="hover:text-yellow-400 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full fixed top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/98 dark:bg-gray-950/98 backdrop-blur-xl shadow-xl py-2"
            : "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md py-4"
        }`}
      >
        <nav
          className={`max-w-7xl mx-auto px-4 flex items-center justify-between transition-all duration-300 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link to={adminPath.home} className="flex items-center group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <img
                src={iconImage}
                alt="Icon"
                className={`w-auto ${isScrolled ? "h-8 sm:h-10" : "h-10 sm:h-12"}`}
              />
              <img
                src={logoImage}
                alt="Le'valor Hotels & Resorts"
                className={`transition-all duration-300 logo-image ${
                  isScrolled ? "h-8 sm:h-10" : "h-10 sm:h-12"
                } mr-3`}
              />
            </motion.div>
          </Link>

          {/* Navigation Menu - Booking Specific */}
          {showMenu && (
            <motion.ul
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:flex items-center gap-1"
            >
              {bookingNavItems.map(({ label, link }) => (
                <li key={link}>
                  <NavLink
                    to={link}
                    className={({ isActive }) =>
                      `relative px-4 py-2 rounded-xl font-medium transition-all duration-300 group ${
                        isActive
                          ? "text-blue-600 dark:text-yellow-400 bg-gradient-to-r from-blue-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 shadow-sm"
                          : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                      }`
                    }
                    onClick={(e) => {
                      if (link.includes("/15")) {
                        e.preventDefault();
                        handlePropertyClick({ link });
                      }
                    }}
                  >
                    {label}
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-700 transition-all duration-300 group-hover:w-3/4"></div>
                  </NavLink>
                </li>
              ))}
            </motion.ul>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Theme Switcher */}
            <div className="ml-2">
              <ThemeSwitcher />
            </div>

            {/* Call Now Button */}
            <a href="tel:+918089090969" className="hidden md:block">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-6 py-2.5 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Call Now
              </motion.button>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidenav(!sidenav)}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors"
              aria-label="Menu"
            >
              {sidenav ? (
                <MdClose className="h-6 w-6" />
              ) : (
                <HiMenuAlt2 className="h-6 w-6" />
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {sidenav && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => setSidenav(false)}
            />
            <motion.div
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-0 left-0 h-full w-4/5 max-w-sm bg-white dark:bg-gray-900 shadow-2xl"
            >
              <div className="h-full flex flex-col">
                {/* Mobile Header */}
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gradient-to-r from-blue-50 to-blue-50 dark:from-gray-800 dark:to-gray-700">
                  <Link
                    to={adminPath.home}
                    className="flex items-center"
                    onClick={() => setSidenav(false)}
                  >
                    <img
                      src={logoImage}
                      alt="Le'valor Hotels & Resorts"
                      className="h-8 logo-image"
                    />
                  </Link>
                  <button
                    onClick={() => setSidenav(false)}
                    className="p-2 rounded-xl hover:bg-white/50 dark:hover:bg-gray-600/50 text-gray-600 dark:text-gray-300 transition-colors"
                  >
                    <MdClose className="h-6 w-6" />
                  </button>
                </div>

                {/* Mobile Navigation Content */}
                <div className="flex-1 overflow-y-auto p-6">
                  <ul className="space-y-3">
                    {bookingNavItems.map(({ label, link }) => (
                      <li key={link}>
                        <NavLink
                          to={link}
                          onClick={() => {
                            setSidenav(false);
                            if (link.includes("/15")) {
                              // Navigate to Le'valor Edappal property
                              navigate(link);
                            }
                          }}
                          className={({ isActive }) =>
                            `flex items-center justify-between px-4 py-4 rounded-xl font-medium transition-all duration-300 ${
                              isActive
                                ? "text-blue-600 dark:text-yellow-400 bg-gradient-to-r from-blue-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 shadow-sm"
                                : "text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 hover:bg-gray-50/50 dark:hover:bg-gray-800/50"
                            }`
                          }
                        >
                          <span>{label}</span>
                        </NavLink>
                      </li>
                    ))}
                  </ul>

                  {/* Mobile Actions */}
                  <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-4">
                    <a
                      href="tel:+918089090969"
                      className="block"
                      onClick={() => setSidenav(false)}
                    >
                      <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-3 rounded-xl font-semibold shadow-lg transition-all duration-300">
                        Call Now
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default BookingHeader;
