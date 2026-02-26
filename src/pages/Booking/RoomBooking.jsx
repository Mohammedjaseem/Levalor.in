import { useState, useEffect, useCallback } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  Users,
  Check,
  User,
  Phone,
  Mail,
  MessageSquare,
  ChevronLeft,
  Shield,
  Bed,
  Maximize2,
  MapPin,
  Utensils,
  X,
  CheckCircle,
  Info,
} from "lucide-react";
import Swal from "sweetalert2";
import useRead from "../../hooks/useRead";
import useCreate from "../../hooks/useCreate";
import { publicApi } from "../../services/bookingRequestService";
import UserLayout from "../../components/layout/UserLayout";

const MEAL_PLAN_LABELS = {
  EP: "European Plan",
  CP: "Continental Plan",
  MAP: "Modified American Plan",
  AP: "American Plan",
};

const RoomBooking = () => {
  const { orgId, roomTypeId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    checkIn,
    checkOut,
    adults,
    children,
    mealPlanKey,
    price,
    roomTypeName,
    mealPlanName,
    mealPlanRemarks,
    roomDescription,
    bedType,
    area,
    maxGuests,
    propertyName,
    propertyLocation,
  } = location.state || {};

  const [formData, setFormData] = useState({
    org: orgId,
    guest_name: "",
    guest_phone: "",
    guest_email: "",
    check_in: checkIn || "",
    check_out: checkOut || "",
    room_type: roomTypeId,
    adults: adults || 2,
    children: children || 0,
    special_request: "",
  });

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch room details
  const fetchRoomDetails = useCallback(() => {
    return publicApi.getSinglePublicRoomTypeListing(roomTypeId, { org: orgId });
  }, [roomTypeId, orgId]);

  const { data: roomData, loading: roomLoading } = useRead(fetchRoomDetails, [
    roomTypeId,
    orgId,
  ]);

  const roomType = roomData?.data?.[0];
  const mealPlanDetails = roomType?.meal_plan_prices?.[mealPlanKey];

  const { createItem } = useCreate(
    publicApi.createPublicBooking,
    () => {},
    () => {},
    () => {},
  );

  useEffect(() => {
    if (!checkIn || !checkOut || !mealPlanKey || !price) {
      navigate(`/booking/${orgId}`);
    }
  }, [checkIn, checkOut, mealPlanKey, price, navigate, orgId]);

  useEffect(() => {
    if (checkIn && checkOut) {
      setFormData((prev) => ({
        ...prev,
        check_in: checkIn,
        check_out: checkOut,
        adults: adults || 2,
        children: children || 0,
      }));
    }
  }, [checkIn, checkOut, adults, children]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const calculateNights = () => {
    if (!checkIn || !checkOut) return 0;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    return Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24));
  };

  const nights = calculateNights();
  const roomPrice = parseFloat(price) || 0;
  const total = nights * roomPrice;

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.guest_name.trim()) {
      Swal.fire({
        icon: "error",
        title: "Missing Information",
        text: "Please enter your full name",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }
    if (!formData.guest_phone.trim() || formData.guest_phone.length < 10) {
      Swal.fire({
        icon: "error",
        title: "Invalid Phone",
        text: "Please enter a valid phone number",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }
    if (!formData.guest_email.trim() || !formData.guest_email.includes("@")) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }

    setShowConfirmation(true);
  };

  const handleConfirmBooking = async () => {
    setIsSubmitting(true);
    try {
      const formDataToSend = new FormData();
      Object.keys(formData).forEach((key) => {
        formDataToSend.append(key, formData[key]);
      });

      await createItem(formDataToSend);

      setShowConfirmation(false);

      Swal.fire({
        icon: "success",
        title: "Booking Confirmed!",
        html: `
          <div style="text-align:left; font-size:14px;">
            <p style="margin-bottom:8px;">Your booking has been successfully submitted.</p>
            <p style="margin-bottom:4px;"><strong>Room:</strong> ${roomTypeName}</p>
            <p style="margin-bottom:4px;"><strong>Plan:</strong> ${mealPlanName} (${mealPlanKey})</p>
            <p style="margin-bottom:4px;"><strong>Dates:</strong> ${formatDate(checkIn)} — ${formatDate(checkOut)}</p>
            <p style="margin-bottom:8px;"><strong>Total:</strong> ₹${total.toLocaleString()}</p>
            <hr style="margin:12px 0;border-color:#e5e7eb;">
            <p style="font-size:13px;color:#6b7280;">Confirmation details will be sent to:</p>
            <p style="font-size:13px;">📧 ${formData.guest_email}</p>
            <p style="font-size:13px;">📱 ${formData.guest_phone}</p>
          </div>
        `,
        confirmButtonText: "Done",
        confirmButtonColor: "#10b981",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/booking");
        }
      });
    } catch (error) {
      console.error("Booking error:", error);
      Swal.fire({
        icon: "error",
        title: "Booking Failed",
        text: "There was an error processing your booking. Please try again.",
        confirmButtonColor: "#3b82f6",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (roomLoading) {
    return (
      <UserLayout
        showFooter={true}
        showFloatingButton={false}
        useBookingHeader={true}
      >
        <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-900">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-blue-200 border-t-blue-600"></div>
              <p className="text-sm text-gray-500">
                Loading booking details...
              </p>
            </div>
          </div>
        </div>
      </UserLayout>
    );
  }

  return (
    <UserLayout
      showFooter={true}
      showFloatingButton={false}
      useBookingHeader={true}
    >
      <div className="min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
              Complete Your Booking
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Review your selection and provide guest details
            </p>
          </div>

          {/* Selected Room & Plan Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-800 dark:to-indigo-900 rounded-2xl p-5 sm:p-6 mb-6 text-white"
          >
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Room image thumbnail */}
              {roomType?.images?.[0] && (
                <div className="w-full sm:w-32 h-24 sm:h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={roomType.images[0].url}
                    alt={roomTypeName}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex-1 min-w-0">
                {propertyName && (
                  <p className="text-blue-200 text-xs flex items-center gap-1 mb-1">
                    <MapPin className="h-3 w-3" />
                    {propertyName}
                    {propertyLocation ? ` • ${propertyLocation}` : ""}
                  </p>
                )}
                <h2 className="text-lg sm:text-xl font-bold mb-1">
                  {roomTypeName}
                </h2>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-blue-200">
                  {bedType && (
                    <span className="flex items-center gap-1">
                      <Bed className="h-3.5 w-3.5" /> {bedType} Bed
                    </span>
                  )}
                  {area && (
                    <span className="flex items-center gap-1">
                      <Maximize2 className="h-3.5 w-3.5" /> {area} sq.ft
                    </span>
                  )}
                  {maxGuests && (
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" /> Up to {maxGuests} guests
                    </span>
                  )}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2.5 py-1 rounded-lg text-xs font-medium">
                    <Utensils className="h-3 w-3" />
                    {mealPlanKey} — {mealPlanName}
                  </span>
                  {mealPlanRemarks && (
                    <span className="text-blue-200 text-xs italic">
                      {mealPlanRemarks}
                    </span>
                  )}
                </div>
              </div>
              {/* Price */}
              <div className="sm:text-right flex-shrink-0 flex sm:flex-col items-center sm:items-end gap-2 sm:gap-0">
                <div className="text-2xl sm:text-3xl font-bold">
                  ₹{total.toLocaleString()}
                </div>
                <div className="text-blue-200 text-xs sm:mt-1">
                  ₹{roomPrice.toLocaleString()} × {nights} night
                  {nights !== 1 ? "s" : ""}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left — Guest Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-5 sm:p-6"
              >
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">
                  Guest Information
                </h2>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                        <input
                          type="text"
                          name="guest_name"
                          value={formData.guest_name}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          placeholder="John Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                        <input
                          type="tel"
                          name="guest_phone"
                          value={formData.guest_phone}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                        <input
                          type="email"
                          name="guest_email"
                          value={formData.guest_email}
                          onChange={handleInputChange}
                          required
                          className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Stay Details (read-only display) */}
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      Stay Details
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
                        <Calendar className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                        <p className="text-[10px] text-gray-500 uppercase">
                          Check-in
                        </p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formatDate(checkIn)}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
                        <Calendar className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                        <p className="text-[10px] text-gray-500 uppercase">
                          Check-out
                        </p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formatDate(checkOut)}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
                        <Users className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                        <p className="text-[10px] text-gray-500 uppercase">
                          Adults
                        </p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formData.adults}
                        </p>
                      </div>
                      <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-3 text-center">
                        <Users className="h-4 w-4 text-blue-500 mx-auto mb-1" />
                        <p className="text-[10px] text-gray-500 uppercase">
                          Children
                        </p>
                        <p className="text-sm font-semibold text-gray-900 dark:text-white">
                          {formData.children}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Special Requests{" "}
                      <span className="text-gray-400 text-xs">(Optional)</span>
                    </label>
                    <div className="relative">
                      <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                      <textarea
                        name="special_request"
                        value={formData.special_request}
                        onChange={handleInputChange}
                        rows="3"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        placeholder="Early check-in, extra pillows, etc."
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3.5 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <Shield className="h-4 w-4" />
                    Review & Confirm Booking
                  </button>
                </form>
              </motion.div>
            </div>

            {/* Right — Summary Sidebar */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-5 sticky top-24"
              >
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                  Price Breakdown
                </h2>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Room ({roomTypeName})
                    </span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      ₹{roomPrice.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Meal Plan ({mealPlanKey})
                    </span>
                    <span className="text-gray-500 dark:text-gray-400 text-xs">
                      Included
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500 dark:text-gray-400">
                      Nights
                    </span>
                    <span className="text-gray-900 dark:text-white font-medium">
                      × {nights}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-100 dark:border-gray-700 mt-4 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-900 dark:text-white">
                      Total
                    </span>
                    <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      ₹{total.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1">
                    Inclusive of all taxes
                  </p>
                </div>

                {/* Info */}
                <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                    Good to Know
                  </h4>
                  <div className="space-y-2">
                    {[
                      "Free cancellation up to 48 hours before check-in",
                      "Confirmation via email and WhatsApp",
                      "ID proof required at check-in",
                    ].map((note, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-2 text-xs text-gray-500 dark:text-gray-400"
                      >
                        <Check className="h-3.5 w-3.5 text-emerald-500 mt-0.5 flex-shrink-0" />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* ─── Confirmation Modal ─────────────────────────────────── */}
        <AnimatePresence>
          {showConfirmation && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
              onClick={() => setShowConfirmation(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
              >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-700">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-blue-600" />
                    Confirm Your Booking
                  </h3>
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 p-1"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5 space-y-5">
                  {/* Property & Room */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                    {propertyName && (
                      <p className="text-xs text-blue-600 dark:text-blue-400 flex items-center gap-1 mb-1">
                        <MapPin className="h-3 w-3" />
                        {propertyName}
                      </p>
                    )}
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {roomTypeName}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                      {mealPlanKey} — {mealPlanName}
                    </p>
                    {mealPlanRemarks && (
                      <p className="text-xs text-gray-500 italic mt-1">
                        {mealPlanRemarks}
                      </p>
                    )}
                  </div>

                  {/* Guest Details */}
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Guest Details
                    </p>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Name</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formData.guest_name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Phone</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formData.guest_phone}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Email</span>
                        <span className="font-medium text-gray-900 dark:text-white text-right break-all">
                          {formData.guest_email}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Stay Details */}
                  <div>
                    <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Stay Details
                    </p>
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">Check-in</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatDate(checkIn)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Check-out</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formatDate(checkOut)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Duration</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {nights} night{nights !== 1 ? "s" : ""}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">Guests</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {formData.adults} adult
                          {formData.adults != 1 ? "s" : ""}
                          {formData.children > 0 &&
                            `, ${formData.children} child${formData.children != 1 ? "ren" : ""}`}
                        </span>
                      </div>
                      {formData.special_request && (
                        <div className="flex justify-between">
                          <span className="text-gray-500">Requests</span>
                          <span className="font-medium text-gray-900 dark:text-white text-right max-w-[200px]">
                            {formData.special_request}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4">
                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className="text-gray-500">
                        ₹{roomPrice.toLocaleString()} × {nights} night
                        {nights !== 1 ? "s" : ""}
                      </span>
                      <span className="text-gray-900 dark:text-white font-medium">
                        ₹{total.toLocaleString()}
                      </span>
                    </div>
                    <div className="border-t border-gray-200 dark:border-gray-600 pt-2 flex justify-between items-center">
                      <span className="font-bold text-gray-900 dark:text-white">
                        Total Amount
                      </span>
                      <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
                        ₹{total.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      Inclusive of all taxes
                    </p>
                  </div>

                  {/* Info note */}
                  <div className="flex items-start gap-2 text-xs text-gray-500 bg-amber-50 dark:bg-amber-900/10 p-3 rounded-lg">
                    <Info className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                    <span>
                      By confirming, you agree to the booking terms.
                      Confirmation will be sent via email and WhatsApp.
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 p-5 border-t border-gray-100 dark:border-gray-700">
                  <button
                    onClick={() => setShowConfirmation(false)}
                    className="flex-1 px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-xl transition-colors"
                  >
                    Go Back
                  </button>
                  <button
                    onClick={handleConfirmBooking}
                    disabled={isSubmitting}
                    className="flex-1 px-4 py-3 text-sm font-semibold bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-60 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin h-4 w-4 border-2 border-white/30 border-t-white rounded-full" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Check className="h-4 w-4" />
                        Confirm Booking
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </UserLayout>
  );
};

export default RoomBooking;
