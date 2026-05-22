import { Routes, Route } from "react-router-dom";
import NotFound from "../pages/Error/NotFound";
import ServerError from "../pages/Error/ServerError";
import { userPath } from "./routeConfig";
import Home from "../pages/User/Home";
import Booking from "../pages/Booking/Booking";
import PropertyRooms from "../pages/Booking/PropertyRooms";
import RoomBooking from "../pages/Booking/RoomBooking";
import BookingFeedback from "../pages/Booking/BookingFeedback";
import LevalorEdappal from "../pages/Property/LevalorEdappal";
import LevalorWayanad from "../pages/Property/LevalorWayanad";
import LevalorThrissur from "../pages/Property/LevalorThrissur";

function UserRoute() {
  return (
    <Routes>
      <Route path="/*" element={<NotFound />} />
      <Route path="/error" element={<ServerError />} />

      {/* Landing */}
      <Route path={userPath.home} element={<Home />} />

      {/* Property detail pages */}
      <Route path={userPath.propertyEdappal} element={<LevalorEdappal />} />
      <Route path={userPath.propertyWayanad} element={<LevalorWayanad />} />
      <Route path={userPath.propertyThrissur} element={<LevalorThrissur />} />

      {/* Booking flow */}
      <Route path={userPath.booking} element={<Booking />} />
      <Route path={userPath.bookingProperty} element={<PropertyRooms />} />
      <Route path={userPath.bookingRoom} element={<RoomBooking />} />
      <Route path={userPath.bookingFeedback} element={<BookingFeedback />} />
    </Routes>
  );
}

export default UserRoute;
