import { useEffect, useState, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MenuOutlined,
  CloseOutlined,
  HomeOutlined,
  DashboardOutlined,
  AppstoreOutlined,
  ShopOutlined,
  LogoutOutlined,
  UserOutlined,
  QuestionCircleOutlined,
  DownOutlined,
  BellOutlined,
  SearchOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Tooltip, Avatar, Tag, Badge, Divider, Input } from "antd";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  selectIsDarkTheme,
  toggleTheme,
} from "../../features/design/themeSlice";
import logoImage from "../../assets/images/logo.png";
import { userActions } from "../../features/auth/userSlice";
import { getUser } from "../../services/profileService";
import ConfirmModal from "../modal/ConfirmModal";
import ThemeSwitcher from "../shared/ThemeSwitcher";
import PropTypes from "prop-types";
import { adminPath, userPath } from "../../routes/routeConfig";
import { ConciergeBell, Users, Utensils } from "lucide-react";

const ProfileSection = ({ user, isCollapsed, handleLogout, isMobile }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const profileRef = useRef(null);

  const toggleProfileMenu = () => setIsProfileOpen(!isProfileOpen);
  const closeProfileMenu = () => setIsProfileOpen(false);

  const fullName = user?.profile_data?.name || "User";
  const email = user?.email || "";
  const isManager = user?.pos_worker_type === "manager";
  const isWorker = user?.pos_worker_type === "worker";
  const isSpare = user?.pos_worker_type === "spare";
  const isReceptionist = user?.designation
    ?.toLowerCase()
    .includes("FOA cum Accountant");

  const roleColor = isManager
    ? "blue"
    : isWorker
    ? "green"
    : isSpare
    ? "orange"
    : isReceptionist
    ? "purple"
    : "cyan";

  const roleName = isManager
    ? "Manager"
    : isWorker
    ? "Worker"
    : isSpare
    ? "Spare Team"
    : isReceptionist
    ? "Receptionist"
    : "Staff";

  const menuItems = [
    {
      key: "profile",
      label: "My Profile",
      icon: <UserOutlined className="text-lg" />,
      path: adminPath.profile,
    },
    {
      key: "settings",
      label: "Settings",
      icon: <SettingOutlined className="text-lg" />,
      path: adminPath.settings,
    },
    {
      key: "help",
      label: "Help Center",
      icon: <QuestionCircleOutlined className="text-lg" />,
      path: adminPath.help,
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        closeProfileMenu();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={profileRef}>
      <motion.div
        className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${
          isMobile
            ? ""
            : "hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-gray-700 dark:hover:to-gray-600"
        }`}
        onClick={toggleProfileMenu}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
          <Badge dot status="success" offset={[-5, 35]}>
            <Avatar
              src={user?.profile_data?.picture}
              icon={<UserOutlined />}
              size={isCollapsed || isMobile ? 40 : 48}
              className="border-2 shadow-lg"
              style={{
                borderColor: `var(--ant-color-${roleColor})`,
                background: `linear-gradient(135deg, var(--ant-color-${roleColor}-light), var(--ant-color-${roleColor}))`,
              }}
            />
          </Badge>
        </motion.div>

        <AnimatePresence>
          {!isCollapsed && !isMobile && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col">
                <h4 className="font-bold text-sm text-gray-800 dark:text-white truncate max-w-[150px]">
                  {fullName}
                </h4>
                <Tag
                  color={roleColor}
                  className="mt-1 text-xs font-semibold w-fit rounded-full px-2"
                >
                  {roleName}
                </Tag>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {isProfileOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ type: "spring", duration: 0.4 }}
            className={`absolute ${
              isMobile ? "right-0 top-16" : isCollapsed ? "left-20" : "left-0"
            } mt-2 w-72 rounded-2xl shadow-2xl z-50 overflow-hidden backdrop-blur-xl`}
            style={{
              background: "rgba(255, 255, 255, 0.95)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
            }}
            onMouseLeave={!isMobile ? closeProfileMenu : undefined}
          >
            <div className="dark:bg-gray-800/95">
              {isMobile && (
                <div className="p-5 bg-gradient-to-br from-blue-500 to-purple-600">
                  <div className="flex items-center gap-4">
                    <Avatar
                      src={user?.profile_data?.picture}
                      icon={<UserOutlined />}
                      size={56}
                      className="border-3 border-white shadow-xl"
                    />
                    <div className="text-white">
                      <h4 className="font-bold text-base">{fullName}</h4>
                      <p className="text-xs opacity-90 truncate max-w-[180px]">
                        {email}
                      </p>
                      <Tag
                        color={roleColor}
                        className="mt-2 text-xs font-semibold rounded-full"
                      >
                        {roleName}
                      </Tag>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-3">
                {menuItems.map((item) => (
                  <Link to={item.path} key={item.key}>
                    <motion.div
                      className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer mb-1 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-gray-700 dark:hover:to-gray-600"
                      onClick={closeProfileMenu}
                      whileHover={{ x: 5, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {item.icon}
                      <span className="text-sm font-medium">{item.label}</span>
                    </motion.div>
                  </Link>
                ))}

                <Divider className="my-2" />

                <motion.div
                  className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30"
                  onClick={() => {
                    handleLogout();
                    closeProfileMenu();
                  }}
                  whileHover={{ x: 5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <LogoutOutlined className="text-lg" />
                  <span className="text-sm font-medium">Logout</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

ProfileSection.propTypes = {
  user: PropTypes.object,
  isCollapsed: PropTypes.bool,
  handleLogout: PropTypes.func.isRequired,
  isMobile: PropTypes.bool,
};

function AdminLayout({ children }) {
  const dispatch = useDispatch();
  const isDarkTheme = useSelector(selectIsDarkTheme);
  const location = useLocation();
  const navigate = useNavigate();
  const [nav, setNav] = useState(false);
  const [open, setOpen] = useState(true);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [activeSubMenu, setActiveSubMenu] = useState({});
  const [searchFocused, setSearchFocused] = useState(false);
  const sidebarRef = useRef(null);

  const logged = localStorage.getItem("userToken") !== null;
  const user = useSelector((state) => state?.user?.user);

  useEffect(() => {
    if (logged) {
      const fetchUserData = async () => {
        try {
          const userResponse = await getUser();
          dispatch(userActions.setUser(userResponse?.data));
          const encodedUserData = btoa(JSON.stringify(userResponse.data));
          localStorage.setItem("userData", encodedUserData);
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };
      fetchUserData();
    }
  }, [logged, dispatch]);

  const handleChange = () => {
    dispatch(toggleTheme());
  };

  const handleLogout = () => {
    localStorage.removeItem("userToken");
    localStorage.removeItem("userData");
    dispatch(userActions.userLogout());
    navigate(userPath.login);
  };

  const toggleSubMenu = (key) => {
    setActiveSubMenu((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };
  

  // Role-based menu configuration
  const getMenuItems = () => {
    const isVerifiedHotelStaff = user?.profile_data?.is_verified_hotel_staff;
    const isHotelAdmin = user?.profile_data?.is_hotel_admin;
    const isReceptionist = user?.designation
      ?.toLowerCase()
      .includes("FOA cum Accountant");

    // If user is not verified hotel staff, show only home
    if (!isVerifiedHotelStaff) {
      return [
        {
          id: 1,
          title: "Home",
          icon: <HomeOutlined className="text-xl" />,
          path: adminPath.home,
        },
      ];
    }

    // Base menu for verified hotel staff
    const baseMenu = [
      {
        id: 1,
        title: "Home",
        icon: <HomeOutlined className="text-xl" />,
        path: adminPath.home,
      },
    ];

    // If user is hotel admin, show all menus
    if (isHotelAdmin) {
      return [
        ...baseMenu,
        {
          id: 2,
          title: "Dashboard",
          icon: <DashboardOutlined className="text-xl" />,
          path: adminPath.dashboard,
        },
        {
          id: 3,
          title: "Reception",
          icon: <ConciergeBell className="text-xl" />,
          subItems: [
            {
              id: 3.1,
              title: "Room Status",
              path: adminPath.roomStatus,
            },
          ],
        },
        {
          id: 4,
          title: "Room",
          icon: <ShopOutlined className="text-xl" />,
          subItems: [
            {
              id: 4.1,
              title: "Room Types",
              path: adminPath.roomTypes,
            },
            {
              id: 4.2,
              title: "Rooms",
              path: adminPath.rooms,
            },
            {
              id: 4.3,
              title: "Room Rates",
              path: adminPath.roomRates,
            },
          ],
        },
        {
          id: 5,
          title: "Food",
          icon: <Utensils className="text-xl" />,
          subItems: [
            {
              id: 5.1,
              title: "Meal Plans",
              path: adminPath.mealPlans,
            },
          ],
        },
        {
          id: 6,
          title: "Staff",
          icon: <Users className="text-xl" />,
          subItems: [
            {
              id: 6.1,
              title: "Staff List",
              path: adminPath.staffList,
            },
          ],
        },
        {
          id: 7,
          title: "Amenity",
          icon: <AppstoreOutlined className="text-xl" />,
          subItems: [
            {
              id: 7.1,
              title: "Amenity Types",
              path: adminPath.amenityTypes,
            },
            {
              id: 7.2,
              title: "Amenities",
              path: adminPath.amenities,
            },
          ],
        },
      ];
    }

    // If user is receptionist, show only home and reception
    if (isReceptionist) {
      return [
        ...baseMenu,
        {
          id: 3,
          title: "Reception",
          icon: <ConciergeBell className="text-xl" />,
          subItems: [
            {
              id: 3.1,
              title: "Room Status",
              path: adminPath.roomStatus,
            },
          ],
        },
      ];
    }

    // For other verified hotel staff (not admin, not receptionist)
    return [
      ...baseMenu,
      {
        id: 2,
        title: "Dashboard",
        icon: <DashboardOutlined className="text-xl" />,
        path: adminPath.dashboard,
      },
    ];
  };

  const mainMenu = getMenuItems();

  useEffect(() => {
    const handleResize = () => {
      setOpen(window.innerWidth > 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setNav(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const renderMenuItem = (menu, isMobile = false) => {
    const isActive = menu.path
      ? location.pathname === menu.path
      : menu.subItems?.some((item) => location.pathname === item.path);

    if (menu.subItems) {
      const menuKey = menu.title.toLowerCase().replace(" ", "");
      const isSubMenuOpen = activeSubMenu[menuKey];

      return (
        <div key={menu.id} className="mb-2">
          <motion.div
            className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition-all ${
              isActive
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
            onClick={() => {
              if (!open && !isMobile) setOpen(true);
              toggleSubMenu(menuKey);
            }}
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              {menu.icon}
              {(open || isMobile) && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="font-semibold"
                >
                  {menu.title}
                </motion.span>
              )}
            </div>
            {(open || isMobile) && (
              <motion.div
                animate={{ rotate: isSubMenuOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <DownOutlined className="text-xs" />
              </motion.div>
            )}
          </motion.div>

          <AnimatePresence>
            {isSubMenuOpen && (open || isMobile) && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-1 ml-4 space-y-1"
              >
                {menu.subItems.map((subItem) => {
                  const isSubActive = location.pathname === subItem.path;
                  return (
                    <motion.div
                      key={subItem.id}
                      className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all ${
                        isSubActive
                          ? "bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 border-l-4 border-blue-500"
                          : "text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      }`}
                      onClick={() => {
                        navigate(subItem.path);
                        if (isMobile) setNav(false);
                      }}
                      whileHover={{ x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="w-2 h-2 rounded-full bg-current opacity-50"></div>
                      <span className="text-sm font-medium">
                        {subItem.title}
                      </span>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      );
    }

    return (
      <Tooltip
        key={menu.id}
        title={!open && !isMobile ? menu.title : null}
        placement="right"
      >
        <motion.div
          className={`flex items-center gap-3 px-4 py-3 mb-2 rounded-xl cursor-pointer transition-all ${
            isActive
              ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          }`}
          onClick={() => {
            navigate(menu.path);
            if (isMobile) setNav(false);
          }}
          whileHover={{ scale: 1.02, x: 5 }}
          whileTap={{ scale: 0.98 }}
        >
          {menu.icon}
          {(open || isMobile) && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-semibold"
            >
              {menu.title}
            </motion.span>
          )}
        </motion.div>
      </Tooltip>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* Desktop Sidebar */}
      <motion.aside
        className="hidden lg:flex flex-col h-screen relative z-30 shadow-2xl"
        animate={{ width: open ? 280 : 80 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div
          className="h-full flex flex-col backdrop-blur-xl"
          style={{
            background: isDarkTheme
              ? "linear-gradient(180deg, #1f2937 0%, #111827 100%)"
              : "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
            borderRight: isDarkTheme
              ? "1px solid rgba(255, 255, 255, 0.1)"
              : "1px solid rgba(0, 0, 0, 0.05)",
          }}
        >
          {/* Logo Section */}
          <div className="p-6">
            <motion.div
              className="flex items-center justify-between"
              animate={{ justifyContent: open ? "flex-start" : "center" }}
            >
              {open ? (
                <motion.div className="flex items-center justify-between w-full">
                  <motion.img
                    src={logoImage}
                    alt="Logo"
                    className="h-10 w-auto logo-image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  />
                  <ThemeSwitcher
                    isDarkTheme={isDarkTheme}
                    handleChange={handleChange}
                  />
                </motion.div>
              ) : (
                <motion.div className="flex items-center justify-center w-full">
                  <ThemeSwitcher
                    isDarkTheme={isDarkTheme}
                    handleChange={handleChange}
                  />
                </motion.div>
              )}
            </motion.div>
          </div>

          {/* Profile Section */}
          {user && (
            <div className="px-4 mb-4">
              <ProfileSection
                user={user}
                isCollapsed={!open}
                handleLogout={() => setShowLogoutModal(true)}
              />
              <Divider className="my-4" />
            </div>
          )}

          {/* Navigation Menu */}
          <div className="flex-1 px-4 overflow-y-auto custom-scrollbar">
            {mainMenu.map((menu) => renderMenuItem(menu))}
          </div>

          {/* Toggle Button */}
          {mainMenu.length > 1 && (
            <div className="p-4">
              <motion.button
                className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl transition-all"
                onClick={() => setOpen(!open)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {open ? "Collapse" : "→"}
              </motion.button>
            </div>
          )}
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <motion.header
          className="lg:hidden sticky top-0 z-20 backdrop-blur-xl shadow-lg"
          style={{
            background: isDarkTheme
              ? "rgba(31, 41, 55, 0.95)"
              : "rgba(255, 255, 255, 0.95)",
          }}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <div className="flex items-center justify-between p-4">
            <motion.button
              onClick={() => setNav(!nav)}
              className="p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              <MenuOutlined className="text-xl" />
            </motion.button>

            <img src={logoImage} alt="Logo" className="h-8 w-auto logo-image" />

            <div className="flex items-center gap-3">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Badge count={5} size="small">
                  <Avatar
                    icon={<BellOutlined />}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 cursor-pointer"
                  />
                </Badge>
              </motion.div>
              {user && (
                <ProfileSection
                  user={user}
                  isCollapsed={false}
                  handleLogout={() => setShowLogoutModal(true)}
                  isMobile={true}
                />
              )}
            </div>
          </div>
        </motion.header>

        {/* Desktop Header */}
        <motion.div
          className="hidden lg:block sticky top-0 z-10 backdrop-blur-xl shadow-sm"
          style={{
            background: isDarkTheme
              ? "rgba(31, 41, 55, 0.8)"
              : "rgba(255, 255, 255, 0.8)",
          }}
          initial={{ y: -50 }}
          animate={{ y: 0 }}
        >
          <div className="flex items-center justify-between p-4">
            <motion.div
              className="flex-1 max-w-xl"
              animate={{ scale: searchFocused ? 1.02 : 1 }}
            >
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchOutlined className="h-4 w-4 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search anything..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                />
              </div>
            </motion.div>

            <div className="flex items-center gap-4">
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Badge count={5} size="small">
                  <Avatar
                    icon={<BellOutlined />}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 cursor-pointer shadow-lg"
                    size="large"
                  />
                </Badge>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {children}
          </motion.div>
        </div>
      </main>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {nav && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNav(false)}
            />
            <motion.aside
              ref={sidebarRef}
              className="fixed top-0 left-0 h-full w-80 max-w-[85vw] shadow-2xl z-50 lg:hidden"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              style={{
                background: isDarkTheme
                  ? "linear-gradient(180deg, #1f2937 0%, #111827 100%)"
                  : "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
              }}
            >
              <div className="flex flex-col h-full">
                {/* Mobile Header */}
                <div className="p-6 bg-gradient-to-r from-blue-500 to-purple-600">
                  <div className="flex items-center justify-between">
                    <img src={logoImage} alt="Logo" className="h-8 w-auto" />
                    <motion.button
                      onClick={() => setNav(false)}
                      className="p-2 rounded-full bg-white/20 text-white"
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <CloseOutlined className="text-xl" />
                    </motion.button>
                  </div>
                </div>

                {/* Mobile Menu */}
                <div className="flex-1 p-4 overflow-y-auto custom-scrollbar">
                  <div className="mb-4">
                    <ThemeSwitcher
                      isDarkTheme={isDarkTheme}
                      handleChange={handleChange}
                    />
                  </div>
                  {mainMenu.map((menu) => renderMenuItem(menu, true))}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Logout Modal */}
      <ConfirmModal
        isOpen={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Confirm Logout"
        message="Are you sure you want to logout?"
        confirmText="Logout"
        cancelText="Cancel"
        isDarkTheme={isDarkTheme}
      />

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
      `}</style>
    </div>
  );
}

AdminLayout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default AdminLayout;
