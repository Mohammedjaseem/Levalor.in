import { Routes, Route } from "react-router-dom";
import NotFound from "../pages/Error/NotFound";
import ServerError from "../pages/Error/ServerError";
import { adminPath, userPath } from "./routeConfig";
import PublicRoute from "../components/auth/PublicRoute";
import PrivateRoute from "../components/auth/PrivateRoute";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import RegisterOTP from "../pages/Auth/RegisterOTP";
import ForgotPassword from "../pages/Auth/ForgotPassword";
import ResetOTP from "../pages/Auth/ResetOTP";
import ResetPassword from "../pages/Auth/ResetPassword";
import Home from "../pages/User/Home";
import ContactPage from "../pages/User/ContactPage";
import StaffProfile from "../pages/Profile/StaffProfile";
import Profile from "../pages/Profile/Profile";
import ProfileEdit from "../pages/Profile/ProfileEdit";
import Help from "../pages/Profile/Help";
import Dashboard from "../pages/Dashboard/Dashboard";
import Booking from "../pages/Booking/Booking";
import PropertyRooms from "../pages/Booking/PropertyRooms";
import RoomBooking from "../pages/Booking/RoomBooking";
import BookingFeedback from "../pages/Booking/BookingFeedback";

function UserRoute() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicRoute role={"user"} route={adminPath.home} />}>
        <Route path={userPath.login} element={<Login />} />
        <Route path={userPath.register} element={<Register />} />
        <Route path={userPath.registerOTP} element={<RegisterOTP />} />
        <Route path={userPath.forgotPassword} element={<ForgotPassword />} />
        <Route path={userPath.resetOTP} element={<ResetOTP />} />
        <Route path={userPath.resetPassword} element={<ResetPassword />} />
      </Route>

      {/* Error Routes */}
      <Route path="/*" element={<NotFound />} />
      <Route path="/error" element={<ServerError />} />

      {/* Public Pages */}
      <Route path={adminPath.home} element={<Home />} />
      <Route path={userPath.booking} element={<Booking />} />
      <Route path={userPath.bookingProperty} element={<PropertyRooms />} />
      <Route path={userPath.bookingRoom} element={<RoomBooking />} />
      <Route path={userPath.bookingFeedback} element={<BookingFeedback />} />
      <Route path={userPath.contact} element={<ContactPage />} />
      <Route path={userPath.staffProfile} element={<StaffProfile />} />

      {/* Private Routes */}
      <Route element={<PrivateRoute role={"user"} route={adminPath.home} />}>
        <Route path={adminPath.profile} element={<Profile />} />
        <Route path={adminPath.help} element={<Help />} />
        <Route path={adminPath.editProfile} element={<ProfileEdit />} />
        <Route path={adminPath.dashboard} element={<Dashboard />} />
      </Route>
    </Routes>
  );
}

export default UserRoute;
