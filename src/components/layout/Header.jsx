import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { MdClose } from "react-icons/md";
import { HiMenuAlt2 } from "react-icons/hi";
import { Phone, Language, ExpandMore } from "@mui/icons-material";
import { userPath } from "../../routes/routeConfig";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin } from "lucide-react";
import iconImage from "../../assets/images/icon.png";
import logoImage from "../../assets/images/logo.png";
import ThemeSwitcher from "../shared/ThemeSwitcher";

const Header = ({ isLandingPage = false }) => {
  const [showMenu, setShowMenu] = useState(true);
  const [sidenav, setSidenav] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [propertiesOpen, setPropertiesOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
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
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [sidenav]);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(sectionId)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setSidenav(false);
  };

  const handleBookNow = () => {
    navigate(userPath.booking);
    setSidenav(false);
  };

  const propertyLinks = [
    {
      label: "Le'valor Wayanad",
      path: userPath.propertyWayanad,
      location: "Meppadi",
      tag: "Resort",
    },
    {
      label: "Le'valor Edappal",
      path: userPath.propertyEdappal,
      location: "Malappuram",
      tag: "Hotel",
    },
    {
      label: "Le'valor Thrissur",
      path: userPath.propertyThrissur,
      location: "Kerala",
      tag: "Coming Soon",
    },
  ];

  const landingNavItems = [
    { label: "Home", id: "hero" },
    { label: "About", id: "about" },
    { label: "Amenities", id: "amenities" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <>
      {/* Top Bar */}
      <div
        className={`bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2 transition-all duration-300 ${
          isScrolled ? "hidden" : "block"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center text-xs sm:text-sm">
          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href="tel:+918089090969"
              className="flex items-center gap-1.5 hover:text-yellow-400 transition-colors"
            >
              <Phone sx={{ fontSize: 14 }} />
              <span>+91 8089 0909 69</span>
            </a>
            <div className="hidden md:flex items-center gap-2">
              <span>⭐ Luxury Hospitality in Kerala</span>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-4">
            <button className="flex items-center gap-1 hover:text-yellow-400 transition-colors">
              <Language sx={{ fontSize: 14 }} />
              <span>EN</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`w-full fixed top-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/98 dark:bg-gray-950/98 backdrop-blur-xl shadow-xl py-2"
            : "bg-white/95 dark:bg-gray-900/95 backdrop-blur-md py-3"
        }`}
      >
        <nav
          className={`max-w-7xl mx-auto px-4 flex items-center justify-between transition-all duration-300 ${
            isScrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link to={userPath.home} className="flex items-center group">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 sm:gap-3"
            >
              <img
                src={iconImage}
                alt="Icon"
                className={`w-auto ${isScrolled ? "h-8" : "h-9 sm:h-10"}`}
              />
              <img
                src={logoImage}
                alt="Le'valor"
                className={`transition-all duration-300 logo-image ${
                  isScrolled ? "h-7 sm:h-9" : "h-8 sm:h-10"
                }`}
              />
            </motion.div>
          </Link>

          {/* Desktop Nav */}
          {showMenu && (
            <motion.ul
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="hidden lg:flex items-center gap-1"
            >
              <li>
                <Link
                  to={userPath.home}
                  className="px-4 py-2 rounded-xl font-medium transition-all text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Home
                </Link>
              </li>

              {/* Properties Dropdown */}
              <li
                className="relative"
                onMouseEnter={() => setPropertiesOpen(true)}
                onMouseLeave={() => setPropertiesOpen(false)}
              >
                <button className="px-4 py-2 rounded-xl font-medium transition-all text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 hover:bg-gray-50 dark:hover:bg-gray-800 flex items-center gap-1">
                  Properties
                  <ExpandMore sx={{ fontSize: 18 }} />
                </button>
                <AnimatePresence>
                  {propertiesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 w-72 pt-2"
                    >
                      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
                        {propertyLinks.map((prop) => (
                          <Link
                            key={prop.path}
                            to={prop.path}
                            onClick={() => setPropertiesOpen(false)}
                            className="flex items-center justify-between px-4 py-3 hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors group"
                          >
                            <div>
                              <p className="font-semibold text-blue-900 dark:text-white text-sm">
                                {prop.label}
                              </p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                                <MapPin size={11} />
                                {prop.location}
                              </p>
                            </div>
                            <span
                              className={`text-xs px-2 py-1 rounded-full font-bold ${
                                prop.tag === "Coming Soon"
                                  ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                                  : "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                              }`}
                            >
                              {prop.tag}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>

              {isLandingPage &&
                landingNavItems.slice(1).map(({ label, id }) => (
                  <li key={id}>
                    <button
                      onClick={() => scrollToSection(id)}
                      className="px-4 py-2 rounded-xl font-medium transition-all text-gray-700 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      {label}
                    </button>
                  </li>
                ))}
            </motion.ul>
          )}

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden sm:block">
              <ThemeSwitcher />
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBookNow}
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-4 sm:px-6 py-2 sm:py-2.5 rounded-xl font-semibold shadow-lg text-sm sm:text-base"
            >
              Book Now
            </motion.button>

            <button
              onClick={() => setSidenav(!sidenav)}
              className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300"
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
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="absolute top-0 left-0 h-full w-4/5 max-w-sm bg-white dark:bg-gray-900 shadow-2xl flex flex-col"
            >
              {/* Mobile Header */}
              <div className="p-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center bg-gradient-to-r from-blue-50 to-blue-50 dark:from-gray-800 dark:to-gray-700">
                <Link to={userPath.home} onClick={() => setSidenav(false)}>
                  <img
                    src={logoImage}
                    alt="Le'valor"
                    className="h-8 logo-image"
                  />
                </Link>
                <button
                  onClick={() => setSidenav(false)}
                  className="p-2 rounded-xl hover:bg-white/50 text-gray-600 dark:text-gray-300"
                >
                  <MdClose className="h-6 w-6" />
                </button>
              </div>

              {/* Mobile Nav Content */}
              <div className="flex-1 overflow-y-auto p-5">
                <Link
                  to={userPath.home}
                  onClick={() => setSidenav(false)}
                  className="block px-4 py-3 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 mb-1"
                >
                  Home
                </Link>

                <div className="mb-1">
                  <p className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Properties
                  </p>
                  {propertyLinks.map((prop) => (
                    <Link
                      key={prop.path}
                      to={prop.path}
                      onClick={() => setSidenav(false)}
                      className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-blue-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-blue-900 dark:text-white text-sm">
                          {prop.label}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                          <MapPin size={11} />
                          {prop.location}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full font-bold ${
                          prop.tag === "Coming Soon"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {prop.tag}
                      </span>
                    </Link>
                  ))}
                </div>

                {isLandingPage && (
                  <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                    {landingNavItems.slice(1).map(({ label, id }) => (
                      <button
                        key={id}
                        onClick={() => scrollToSection(id)}
                        className="w-full text-left px-4 py-3 rounded-xl font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                  <button
                    onClick={handleBookNow}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg"
                  >
                    Book Now
                  </button>
                  <a
                    href="tel:+918089090969"
                    className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold shadow-lg flex items-center justify-center gap-2"
                  >
                    <Phone sx={{ fontSize: 18 }} />
                    Call Now
                  </a>
                  <div className="flex justify-center pt-2">
                    <ThemeSwitcher />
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

export default Header;
