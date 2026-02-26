import React, { useState, useEffect, useCallback } from "react";
import {
  useParams,
  useSearchParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { DatePicker } from "antd";
import dayjs from "dayjs";
import {
  Users,
  Check,
  Wifi,
  Coffee,
  Tv,
  Wind,
  Bath,
  Bed,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  Image as ImageIcon,
  MapPin,
  Star,
  Utensils,
  Minus,
  Plus,
  Search,
} from "lucide-react";
import Swal from "sweetalert2";
import useRead from "../../hooks/useRead";
import { publicApi } from "../../services/bookingRequestService";
import UserLayout from "../../components/layout/UserLayout";

const { RangePicker } = DatePicker;

const PROPERTY_MAP = {
  15: {
    name: "Le'valor Hotel Edappal",
    location: "Edappal, Kerala",
    rating: 4.8,
    type: "Hotel",
  },
};

const MEAL_PLAN_ORDER = ["EP", "CP", "MAP", "AP"];

const MEAL_PLAN_LABELS = {
  EP: "European Plan",
  CP: "Continental Plan",
  MAP: "Modified American Plan",
  AP: "American Plan",
};

/* ─── Image Gallery Modal ──────────────────────────────────────── */
const ImageGalleryModal = ({ images, roomName, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setCurrentIndex(0);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "ArrowLeft")
        setCurrentIndex((p) => (p > 0 ? p - 1 : images.length - 1));
      if (e.key === "ArrowRight")
        setCurrentIndex((p) => (p < images.length - 1 ? p + 1 : 0));
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, images.length, onClose]);

  if (!isOpen || !images?.length) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-4xl px-3 sm:px-4 flex flex-col items-center"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute -top-10 right-3 sm:right-4 text-white/80 hover:text-white z-10 p-1"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Room name + counter */}
          <div className="text-white text-center mb-3 text-base sm:text-lg font-semibold w-full truncate px-8">
            {roomName}
            <span className="text-white/60 text-xs sm:text-sm ml-2">
              {currentIndex + 1} / {images.length}
            </span>
          </div>

          {/* Main image */}
          <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-xl overflow-hidden bg-gray-900">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={images[currentIndex]?.url}
                alt={`${roomName} ${currentIndex + 1}`}
                className="w-full h-full object-contain"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              />
            </AnimatePresence>

            {images.length > 1 && (
              <>
                <button
                  onClick={() =>
                    setCurrentIndex((p) => (p > 0 ? p - 1 : images.length - 1))
                  }
                  className="absolute left-1.5 sm:left-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-colors"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  onClick={() =>
                    setCurrentIndex((p) => (p < images.length - 1 ? p + 1 : 0))
                  }
                  className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 sm:p-3 rounded-full transition-colors"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 mt-3 justify-center overflow-x-auto pb-2 px-2 w-full max-w-full">
              {images.map((img, idx) => (
                <button
                  key={img.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`flex-shrink-0 w-14 h-14 sm:w-18 sm:h-18 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentIndex
                      ? "border-white ring-2 ring-white/30"
                      : "border-transparent opacity-60 hover:opacity-90"
                  }`}
                >
                  <img
                    src={img.url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ─── Room Image Carousel (inline card) ────────────────────────── */
const RoomImageCarousel = ({ images, roomName, onOpenGallery }) => {
  const [idx, setIdx] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="w-full h-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center min-h-[200px] sm:min-h-[240px]">
        <Bed className="h-12 w-12 sm:h-14 sm:w-14 text-gray-300 dark:text-gray-500" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[200px] sm:min-h-[260px] group">
      <img
        src={images[idx]?.url}
        alt={roomName}
        className="w-full h-full object-cover cursor-pointer"
        onClick={onOpenGallery}
      />
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIdx((p) => (p > 0 ? p - 1 : images.length - 1));
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full sm:opacity-0 sm:group-hover:opacity-100 transition-all"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIdx((p) => (p < images.length - 1 ? p + 1 : 0));
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-1.5 rounded-full sm:opacity-0 sm:group-hover:opacity-100 transition-all"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}
      {images.length > 1 && (
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
          {images.map((_, i) => (
            <span
              key={i}
              className={`block w-1.5 h-1.5 rounded-full transition-all ${
                i === idx ? "bg-white w-4" : "bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
      <button
        onClick={onOpenGallery}
        className="absolute bottom-2 right-2 bg-black/50 hover:bg-black/70 text-white px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 transition-colors"
      >
        <ImageIcon className="h-3.5 w-3.5" />
        {images.length}
      </button>
    </div>
  );
};

/* ─── Main Component ───────────────────────────────────────────── */
const PropertyRooms = () => {
  const { orgId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const today = dayjs();
  const tomorrow = today.add(1, "day");

  const [checkIn, setCheckIn] = useState(
    searchParams.get("check_in") || today.format("YYYY-MM-DD"),
  );
  const [checkOut, setCheckOut] = useState(
    searchParams.get("check_out") || tomorrow.format("YYYY-MM-DD"),
  );
  const [adults, setAdults] = useState(
    parseInt(searchParams.get("adults")) || 2,
  );
  const [children, setChildren] = useState(
    parseInt(searchParams.get("children")) || 0,
  );
  const [selectedMealPlan, setSelectedMealPlan] = useState({});
  const [galleryRoom, setGalleryRoom] = useState(null);

  const propertyInfo = PROPERTY_MAP[orgId] || {
    name: "Property",
    location: "",
    rating: null,
    type: "Hotel",
  };

  const fetchRooms = useCallback(() => {
    return publicApi.getAllPublicRoomTypeListing({
      org: orgId,
      check_in: checkIn,
      check_out: checkOut,
    });
  }, [orgId, checkIn, checkOut]);

  const { data, loading, refetch } = useRead(fetchRooms, [checkIn, checkOut]);
  const roomTypes = data?.data || [];

  useEffect(() => {
    const params = new URLSearchParams();
    if (checkIn) params.set("check_in", checkIn);
    if (checkOut) params.set("check_out", checkOut);
    params.set("adults", adults.toString());
    params.set("children", children.toString());
    setSearchParams(params, { replace: true });
  }, [checkIn, checkOut, adults, children, setSearchParams]);

  useEffect(() => {
    const handlePopState = () => {
      navigate("/booking", { replace: true });
    };
    window.history.pushState({ page: "propertyRooms" }, "");
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [navigate]);

  const handleDateChange = (dates) => {
    if (dates && dates[0] && dates[1]) {
      setCheckIn(dates[0].format("YYYY-MM-DD"));
      setCheckOut(dates[1].format("YYYY-MM-DD"));
    }
  };

  const handleSelectRoom = (roomTypeId, mealPlanKey, price) => {
    const roomType = roomTypes.find((r) => r.id === roomTypeId);
    if (!roomType || roomType.availability.status === "sold_out") return;
    const plan = roomType.meal_plan_prices[mealPlanKey];
    navigate(`/booking/${orgId}/room/${roomTypeId}`, {
      state: {
        checkIn,
        checkOut,
        adults,
        children,
        mealPlanKey,
        price,
        roomTypeName: roomType.name,
        mealPlanName: plan?.name || "",
        mealPlanRemarks: plan?.remarks || "",
        roomDescription: roomType.description,
        bedType: roomType.bed_type,
        area: roomType.area,
        maxGuests: roomType.max_guests,
        propertyName: propertyInfo.name,
        propertyLocation: propertyInfo.location,
      },
    });
  };

  const getAmenityIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes("wifi")) return <Wifi className="h-3.5 w-3.5" />;
    if (n.includes("coffee") || n.includes("tea"))
      return <Coffee className="h-3.5 w-3.5" />;
    if (n.includes("tv")) return <Tv className="h-3.5 w-3.5" />;
    if (n.includes("ac") || n.includes("air conditioning"))
      return <Wind className="h-3.5 w-3.5" />;
    if (n.includes("bath") || n.includes("shower"))
      return <Bath className="h-3.5 w-3.5" />;
    return <Check className="h-3.5 w-3.5" />;
  };

  const nights = dayjs(checkOut).diff(dayjs(checkIn), "day");

  const groupAmenities = (amenities) => {
    if (!amenities) return {};
    return amenities.reduce((acc, a) => {
      const type = a.amenity_type || "Other";
      if (!acc[type]) acc[type] = [];
      acc[type].push(a);
      return acc;
    }, {});
  };

  const sortedMealPlans = (mealPlanPrices) => {
    if (!mealPlanPrices) return [];
    return MEAL_PLAN_ORDER.filter((k) => mealPlanPrices[k]).map((k) => ({
      key: k,
      ...mealPlanPrices[k],
    }));
  };

  /* ─── Loading ──────────────────────────────────────────────── */
  if (loading) {
    return (
      <UserLayout
        showFooter={true}
        showFloatingButton={false}
        useBookingHeader={true}
      >
        <div className="min-h-screen">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="flex flex-col items-center justify-center h-64 gap-3">
              <div className="animate-spin rounded-full h-10 w-10 border-[3px] border-blue-200 border-t-blue-600" />
              <p className="text-sm text-gray-500">Loading rooms...</p>
            </div>
          </div>
        </div>
      </UserLayout>
    );
  }

  /* ─── Render ───────────────────────────────────────────────── */
  return (
    <UserLayout
      showFooter={true}
      showFloatingButton={false}
      useBookingHeader={true}
    >
      {/*
        Ant Design RangePicker mobile fix:
        - Center the dropdown popup on small screens
        - Stack the two calendar panels vertically
        - Shrink cell sizes to fit narrow viewports
      */}
      <style>{`
        .ant-picker-dropdown {
          max-width: 100vw !important;
        }
        @media (max-width: 639px) {
          /* Center the popup and constrain its width */
          .ant-picker-dropdown {
            left: 50% !important;
            transform: translateX(-50%) !important;
            width: calc(100vw - 16px) !important;
            max-width: 360px !important;
          }
          /* Stack panels vertically instead of side-by-side */
          .ant-picker-dropdown .ant-picker-panels {
            flex-direction: column !important;
          }
          .ant-picker-dropdown .ant-picker-panel {
            width: 100% !important;
          }
          .ant-picker-dropdown .ant-picker-date-panel {
            width: 100% !important;
          }
          .ant-picker-dropdown .ant-picker-body {
            padding: 8px 4px !important;
          }
          .ant-picker-dropdown .ant-picker-content {
            width: 100% !important;
          }
          .ant-picker-dropdown .ant-picker-content th,
          .ant-picker-dropdown .ant-picker-content td {
            min-width: 0 !important;
            padding: 2px 0 !important;
          }
          .ant-picker-dropdown .ant-picker-cell {
            padding: 2px 0 !important;
          }
          .ant-picker-dropdown .ant-picker-cell-inner {
            min-width: 28px !important;
            height: 28px !important;
            line-height: 28px !important;
            font-size: 13px !important;
          }
          /* Shrink header controls */
          .ant-picker-dropdown .ant-picker-header {
            padding: 0 4px !important;
          }
          .ant-picker-dropdown .ant-picker-header button {
            font-size: 13px !important;
          }
        }
        /* Also fix the RangePicker input on very small screens */
        @media (max-width: 400px) {
          .ant-picker-range {
            padding-left: 8px !important;
            padding-right: 8px !important;
          }
          .ant-picker-range .ant-picker-input > input {
            font-size: 13px !important;
          }
          .ant-picker-range .ant-picker-active-bar {
            margin-inline-start: 8px !important;
          }
        }
      `}</style>

      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* ── Property Header ────────────────────────────────── */}
          <div className="mb-5 sm:mb-6">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-tight">
              {propertyInfo.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
              {propertyInfo.location && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {propertyInfo.location}
                </span>
              )}
              {propertyInfo.rating && (
                <span className="flex items-center gap-1">
                  <Star
                    className="h-3.5 w-3.5 text-amber-500"
                    fill="currentColor"
                  />
                  {propertyInfo.rating}
                </span>
              )}
              <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded text-xs font-medium">
                {propertyInfo.type}
              </span>
            </div>
          </div>

          {/* ── Search / Filter Card ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 p-4 sm:p-6 mb-6 sm:mb-8 relative"
            id="search-filter-card"
          >
            <div className="flex flex-col gap-4">
              {/* Row: Date + Guests + Search */}
              <div className="flex flex-col lg:flex-row gap-4 lg:items-end">
                {/* Date Range — full width container */}
                <div className="flex-1 min-w-0">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Check-in — Check-out
                  </label>
                  <RangePicker
                    value={[dayjs(checkIn), dayjs(checkOut)]}
                    onChange={handleDateChange}
                    format="DD MMM YYYY"
                    disabledDate={(current) =>
                      current && current < dayjs().startOf("day")
                    }
                    size="large"
                    className="w-full !rounded-xl"
                    style={{ height: 48, width: "100%" }}
                    popupClassName="responsive-range-picker-popup"
                    popupStyle={{ maxWidth: "100vw" }}
                    getPopupContainer={() =>
                      document.getElementById("search-filter-card") ||
                      document.body
                    }
                    separator={
                      <span className="text-gray-400 mx-0 sm:mx-1">→</span>
                    }
                    inputReadOnly
                  />
                </div>

                {/* Guests */}
                <div className="flex gap-3 w-full lg:w-auto flex-shrink-0">
                  {/* Adults */}
                  <div className="flex-1 lg:w-32">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Adults
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 h-12">
                      <button
                        type="button"
                        onClick={() => setAdults((p) => Math.max(1, p - 1))}
                        className="px-3 h-full text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 active:bg-gray-200 dark:active:bg-gray-600 rounded-l-xl transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex-1 text-center font-semibold text-gray-900 dark:text-white select-none">
                        {adults}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdults((p) => Math.min(10, p + 1))}
                        className="px-3 h-full text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 active:bg-gray-200 dark:active:bg-gray-600 rounded-r-xl transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  {/* Children */}
                  <div className="flex-1 lg:w-32">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                      Children
                    </label>
                    <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-xl bg-gray-50 dark:bg-gray-700 h-12">
                      <button
                        type="button"
                        onClick={() => setChildren((p) => Math.max(0, p - 1))}
                        className="px-3 h-full text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 active:bg-gray-200 dark:active:bg-gray-600 rounded-l-xl transition-colors"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="flex-1 text-center font-semibold text-gray-900 dark:text-white select-none">
                        {children}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildren((p) => Math.min(10, p + 1))}
                        className="px-3 h-full text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 active:bg-gray-200 dark:active:bg-gray-600 rounded-r-xl transition-colors"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Search button */}
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white h-12 px-8 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 flex-shrink-0"
                >
                  <Search className="h-4 w-4" />
                  <span>Search</span>
                </button>
              </div>
            </div>

            {/* Stay summary */}
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-sm text-gray-500 dark:text-gray-400">
              <span className="font-medium text-gray-700 dark:text-gray-300">
                {nights} night{nights !== 1 ? "s" : ""}
              </span>
              <span>•</span>
              <span>
                {adults} adult{adults !== 1 ? "s" : ""}
              </span>
              {children > 0 && (
                <>
                  <span>•</span>
                  <span>
                    {children} child{children !== 1 ? "ren" : ""}
                  </span>
                </>
              )}
            </div>
          </motion.div>

          {/* ── Room Cards ────────────────────────────────────── */}
          <div className="space-y-5 sm:space-y-6">
            {roomTypes.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-14 sm:py-16"
              >
                <Bed className="h-14 w-14 sm:h-16 sm:w-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" />
                <h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  No rooms available
                </h3>
                <p className="text-sm text-gray-400">
                  Try adjusting your dates to find availability
                </p>
              </motion.div>
            ) : (
              roomTypes.map((roomType, i) => {
                const amenityGroups = groupAmenities(roomType.amenities);
                const plans = sortedMealPlans(roomType.meal_plan_prices);

                return (
                  <motion.div
                    key={roomType.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden"
                  >
                    <div className="flex flex-col md:flex-row">
                      {/* ── Image ── */}
                      <div className="w-full md:w-2/5 lg:w-1/3 relative">
                        <RoomImageCarousel
                          images={roomType.images}
                          roomName={roomType.name}
                          onOpenGallery={() => setGalleryRoom(roomType)}
                        />
                        <div className="absolute top-3 left-3 z-10">
                          {roomType.availability.status === "available" ? (
                            <span className="bg-emerald-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
                              Available
                            </span>
                          ) : roomType.availability.status === "sold_out" ? (
                            <span className="bg-red-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
                              Sold Out
                            </span>
                          ) : (
                            <span className="bg-amber-500 text-white text-[11px] font-semibold px-2.5 py-1 rounded-full shadow">
                              Limited
                            </span>
                          )}
                        </div>
                        {roomType.availability.available_rooms > 0 && (
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-lg text-[11px] font-bold text-gray-800 shadow z-10">
                            {roomType.availability.available_rooms} room
                            {roomType.availability.available_rooms !== 1
                              ? "s"
                              : ""}{" "}
                            left
                          </div>
                        )}
                      </div>

                      {/* ── Details ── */}
                      <div className="w-full md:w-3/5 lg:w-2/3 p-4 sm:p-5 md:p-6 flex flex-col">
                        {/* Room header */}
                        <div className="mb-3 sm:mb-4">
                          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-1.5">
                            {roomType.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Users className="h-3.5 w-3.5" />
                              {roomType.max_guests} guests
                            </span>
                            <span className="flex items-center gap-1">
                              <Bed className="h-3.5 w-3.5" />
                              {roomType.bed_type}
                            </span>
                            <span className="flex items-center gap-1">
                              <Maximize2 className="h-3.5 w-3.5" />
                              {roomType.area} sq.ft
                            </span>
                          </div>
                          {roomType.description && (
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-2 leading-relaxed line-clamp-2">
                              {roomType.description}
                            </p>
                          )}
                        </div>

                        {/* Amenities grouped by category */}
                        {Object.keys(amenityGroups).length > 0 && (
                          <div className="mb-4 sm:mb-5">
                            {Object.entries(amenityGroups).map(
                              ([category, items]) => (
                                <div key={category} className="mb-2 last:mb-0">
                                  <p className="text-[10px] sm:text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-1">
                                    {category}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                    {items.map((amenity) => (
                                      <span
                                        key={amenity.id}
                                        className="inline-flex items-center gap-1 bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg text-[11px] sm:text-xs"
                                      >
                                        {getAmenityIcon(amenity.name)}
                                        {amenity.name}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ),
                            )}
                          </div>
                        )}

                        {/* ── Meal Plans ── */}
                        <div className="border-t border-gray-100 dark:border-gray-700 pt-4 sm:pt-5 mt-auto">
                          <h4 className="text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2.5 sm:mb-3 flex items-center gap-1.5">
                            <Utensils className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            Select a Rate Plan
                          </h4>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                            {plans.map((plan) => {
                              const isSelected =
                                selectedMealPlan[roomType.id] === plan.key;
                              const isSoldOut =
                                roomType.availability.status === "sold_out";

                              return (
                                <div
                                  key={plan.key}
                                  onClick={() => {
                                    if (!isSoldOut)
                                      setSelectedMealPlan((prev) => ({
                                        ...prev,
                                        [roomType.id]: plan.key,
                                      }));
                                  }}
                                  className={`relative border rounded-xl p-3 sm:p-3.5 cursor-pointer transition-all duration-200 ${
                                    isSelected
                                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 ring-2 ring-blue-500/20"
                                      : "border-gray-200 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-600"
                                  } ${
                                    isSoldOut
                                      ? "opacity-40 cursor-not-allowed"
                                      : ""
                                  }`}
                                >
                                  {isSelected && (
                                    <div className="absolute top-2 right-2 bg-blue-500 text-white p-0.5 rounded-full">
                                      <Check className="h-3 w-3" />
                                    </div>
                                  )}

                                  <div className="flex items-center gap-1.5 mb-0.5">
                                    <span className="text-sm font-bold text-gray-900 dark:text-white">
                                      {plan.meal_plan}
                                    </span>
                                    <span className="text-[10px] text-gray-400 dark:text-gray-500 hidden sm:inline">
                                      {MEAL_PLAN_LABELS[plan.key] || ""}
                                    </span>
                                  </div>

                                  <p className="text-[11px] sm:text-xs text-gray-500 dark:text-gray-400 mb-1">
                                    {plan.name}
                                  </p>

                                  {plan.remarks && (
                                    <p className="text-[10px] sm:text-[11px] text-gray-400 dark:text-gray-500 italic mb-1.5 leading-snug">
                                      {plan.remarks}
                                    </p>
                                  )}

                                  <div className="flex items-baseline gap-1">
                                    <span className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                                      ₹{parseFloat(plan.price).toLocaleString()}
                                    </span>
                                    <span className="text-[10px] text-gray-400">
                                      /night
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Book row */}
                          <div className="mt-3 sm:mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                            {selectedMealPlan[roomType.id] && (
                              <div className="text-sm text-gray-600 dark:text-gray-400 text-center sm:text-left">
                                Total for {nights} night
                                {nights !== 1 ? "s" : ""}:{" "}
                                <span className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">
                                  ₹
                                  {(
                                    nights *
                                    parseFloat(
                                      roomType.meal_plan_prices[
                                        selectedMealPlan[roomType.id]
                                      ]?.price || 0,
                                    )
                                  ).toLocaleString()}
                                </span>
                              </div>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                const sel = selectedMealPlan[roomType.id];
                                const p = roomType.meal_plan_prices[sel]?.price;
                                if (sel && p) {
                                  handleSelectRoom(roomType.id, sel, p);
                                } else {
                                  Swal.fire({
                                    icon: "info",
                                    title: "Select a Meal Plan",
                                    text: "Please choose a meal plan to proceed",
                                    confirmButtonColor: "#3b82f6",
                                  });
                                }
                              }}
                              disabled={
                                roomType.availability.status === "sold_out" ||
                                !selectedMealPlan[roomType.id]
                              }
                              className={`w-full sm:w-auto px-6 sm:px-8 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                                roomType.availability.status === "sold_out"
                                  ? "bg-gray-200 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                                  : selectedMealPlan[roomType.id]
                                    ? "bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
                                    : "bg-gray-100 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                              }`}
                            >
                              {roomType.availability.status === "sold_out"
                                ? "Sold Out"
                                : "Book Now →"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
          </div>

          {/* ── Footer ────────────────────────────────────────── */}
          <div className="mt-8 sm:mt-10 text-center text-xs sm:text-sm text-gray-400 dark:text-gray-500 pb-4">
            <p>Prices are inclusive of all applicable taxes.</p>
            <p className="mt-1">
              Need help?{" "}
              <a
                href="tel:+918089090969"
                className="text-blue-600 dark:text-blue-400 hover:underline"
              >
                +91 8089 0909 69
              </a>
            </p>
          </div>
        </div>

        {/* ── Image Gallery Modal ─────────────────────────────── */}
        <ImageGalleryModal
          images={galleryRoom?.images || []}
          roomName={galleryRoom?.name || ""}
          isOpen={!!galleryRoom}
          onClose={() => setGalleryRoom(null)}
        />
      </div>
    </UserLayout>
  );
};

export default PropertyRooms;
