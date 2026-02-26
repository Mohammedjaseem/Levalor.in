import PropTypes from "prop-types";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "./Header";
import BookingHeader from "./BookingHeader";
import Footer from "./Footer";
import { getUser } from "../../services/profileService";
import { useDispatch } from "react-redux";
import { userActions } from "../../features/auth/userSlice";
import FloatingButton from "../landing/FloatingButton";

const UserLayout = ({
  children,
  showFooter = true,
  showFloatingButton = true,
  useBookingHeader = false,
}) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const logged = localStorage.getItem("userToken") !== null;

  // Determine if we're on the landing page (home page)
  const isLandingPage = location.pathname === "/";

  // Check if we're on booking routes
  const isBookingRoute = location.pathname.startsWith("/booking");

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

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-white dark:bg-gray-950">
      <div className="min-h-screen flex flex-col transition-colors duration-300">
        {/* Conditionally render Header or BookingHeader */}
        {isBookingRoute || useBookingHeader ? (
          <BookingHeader isLandingPage={isLandingPage} />
        ) : (
          <Header isLandingPage={isLandingPage} />
        )}

        <main
          className={`flex-1 ${
            isLandingPage ? "" : "container mt-20 lg:mt-24 mx-auto px-4 md:py-6"
          }`}
        >
          {children}
        </main>

        {showFooter && <Footer />}
        {showFloatingButton && <FloatingButton />}
      </div>
    </div>
  );
};

UserLayout.propTypes = {
  children: PropTypes.node.isRequired,
  showFooter: PropTypes.bool,
  showFloatingButton: PropTypes.bool,
  useBookingHeader: PropTypes.bool,
};

export default UserLayout;
