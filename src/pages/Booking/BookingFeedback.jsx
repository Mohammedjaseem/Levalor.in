import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Send, MessageSquare, CheckCircle, Sparkles } from "lucide-react";
import Swal from "sweetalert2";
import { publicApi } from "../../services/bookingRequestService";
import UserLayout from "../../components/layout/UserLayout";

/* ─── Rating Labels ────────────────────────────────────────────── */
const RATING_CONFIG = [
  { value: 1, label: "Poor", emoji: "😞", color: "from-red-400 to-red-500" },
  {
    value: 2,
    label: "Fair",
    emoji: "😐",
    color: "from-orange-400 to-orange-500",
  },
  {
    value: 3,
    label: "Good",
    emoji: "🙂",
    color: "from-yellow-400 to-yellow-500",
  },
  {
    value: 4,
    label: "Very Good",
    emoji: "😊",
    color: "from-emerald-400 to-emerald-500",
  },
  {
    value: 5,
    label: "Excellent",
    emoji: "🤩",
    color: "from-blue-500 to-indigo-500",
  },
];

/* ─── Star Rating Component ────────────────────────────────────── */
const StarRating = ({ rating, setRating, hoveredStar, setHoveredStar }) => {
  const activeRating = hoveredStar || rating;
  const config = RATING_CONFIG[activeRating - 1];

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Stars */}
      <div className="flex items-center gap-1 sm:gap-2">
        {[1, 2, 3, 4, 5].map((star) => {
          const isActive = star <= activeRating;
          return (
            <motion.button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoveredStar(star)}
              onMouseLeave={() => setHoveredStar(0)}
              whileHover={{ scale: 1.2, y: -4 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-1 sm:p-1.5 focus:outline-none group"
            >
              <Star
                className={`h-9 w-9 sm:h-11 sm:w-11 transition-all duration-300 ${
                  isActive
                    ? "text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                    : "text-gray-200 dark:text-gray-600 group-hover:text-amber-200 dark:group-hover:text-amber-700"
                }`}
                fill={isActive ? "currentColor" : "none"}
                strokeWidth={isActive ? 1 : 1.5}
              />
              {isActive && (
                <motion.div
                  layoutId="star-glow"
                  className="absolute inset-0 rounded-full bg-amber-400/10 blur-md"
                  initial={false}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Label + Emoji */}
      <AnimatePresence mode="wait">
        {activeRating > 0 && config && (
          <motion.div
            key={activeRating}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl">{config.emoji}</span>
            <span
              className={`text-sm sm:text-base font-semibold bg-gradient-to-r ${config.color} bg-clip-text text-transparent`}
            >
              {config.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {!activeRating && (
        <p className="text-sm text-gray-400 dark:text-gray-500">
          Tap a star to rate your experience
        </p>
      )}
    </div>
  );
};

/* ─── Success Screen ───────────────────────────────────────────── */
const SuccessScreen = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ type: "spring", stiffness: 200, damping: 20 }}
    className="flex flex-col items-center justify-center text-center py-10 sm:py-16 px-4"
  >
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 0.2, type: "spring", stiffness: 300, damping: 15 }}
      className="relative mb-6"
    >
      <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-emerald-500/25">
        <CheckCircle
          className="h-10 w-10 sm:h-12 sm:w-12 text-white"
          strokeWidth={2}
        />
      </div>
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.3, 1] }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="absolute -top-1 -right-1"
      >
        <Sparkles className="h-6 w-6 text-amber-400" fill="currentColor" />
      </motion.div>
    </motion.div>

    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3"
    >
      Thank You!
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="text-gray-500 dark:text-gray-400 text-sm sm:text-base max-w-md leading-relaxed"
    >
      Your feedback has been submitted successfully. We truly appreciate you
      taking the time to share your experience with us.
    </motion.p>

    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.6 }}
      className="mt-8 flex items-center gap-2 text-sm text-gray-400 dark:text-gray-500"
    >
      <span>⭐</span>
      <span>Your opinion helps us serve you better</span>
    </motion.div>
  </motion.div>
);

/* ─── Main Feedback Component ──────────────────────────────────── */
const BookingFeedback = () => {
  const { uniqueId } = useParams();
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [charCount, setCharCount] = useState(0);

  const MAX_CHARS = 1000;

  useEffect(() => {
    setCharCount(feedback.length);
  }, [feedback]);

  const handleSubmit = async () => {
    if (!rating) {
      Swal.fire({
        icon: "warning",
        title: "Rating Required",
        text: "Please select a star rating before submitting.",
        confirmButtonColor: "#3b82f6",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("unique_id", uniqueId);
      formData.append("rating", rating);
      formData.append("feedback", feedback.trim());

      const response = await publicApi.submitFeedback(formData);

      if (response.data?.success !== false) {
        setIsSubmitted(true);
      } else {
        Swal.fire({
          icon: "error",
          title: "Submission Failed",
          text:
            response.data?.message || "Something went wrong. Please try again.",
          confirmButtonColor: "#3b82f6",
        });
      }
    } catch (error) {
      const msg =
        error.response?.data?.message ||
        error.message ||
        "Something went wrong. Please try again.";
      Swal.fire({
        icon: "error",
        title: "Oops!",
        text:
          typeof msg === "string"
            ? msg
            : "Submission failed. Please try again.",
        confirmButtonColor: "#3b82f6",
      });
      console.error("Feedback submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const activeConfig = RATING_CONFIG[(hoveredStar || rating) - 1];

  return (
    <UserLayout
      showFooter={true}
      showFloatingButton={false}
      useBookingHeader={true}
    >
      {/* Custom styles */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        .feedback-page * {
          font-family: 'DM Sans', sans-serif;
        }
        .feedback-textarea::-webkit-scrollbar {
          width: 4px;
        }
        .feedback-textarea::-webkit-scrollbar-track {
          background: transparent;
        }
        .feedback-textarea::-webkit-scrollbar-thumb {
          background: #d1d5db;
          border-radius: 999px;
        }
        .dark .feedback-textarea::-webkit-scrollbar-thumb {
          background: #4b5563;
        }
      `}</style>

      <div className="feedback-page min-h-[calc(100vh-200px)]">
        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-lg mx-auto z-10"
        >
          <div
            className={`bg-white dark:bg-gray-800 rounded-2xl sm:rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-500 ${
              isSubmitted ? "" : "shadow-blue-500/5"
            }`}
          >
            {/* Gradient Accent Bar */}
            <div
              className={`h-1.5 w-full bg-gradient-to-r transition-all duration-500 ${
                activeConfig
                  ? activeConfig.color
                  : "from-blue-400 via-indigo-400 to-purple-400"
              }`}
            />

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <SuccessScreen key="success" />
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-5 sm:p-8"
                >
                  {/* Header */}
                  <div className="text-center mb-6 sm:mb-8">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        delay: 0.2,
                        type: "spring",
                        stiffness: 300,
                      }}
                      className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/30 dark:to-indigo-900/30 rounded-2xl mb-4"
                    >
                      <MessageSquare className="h-7 w-7 sm:h-8 sm:w-8 text-blue-600 dark:text-blue-400" />
                    </motion.div>

                    <motion.h1
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                      className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2"
                    >
                      How was your stay?
                    </motion.h1>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="text-sm sm:text-base text-gray-500 dark:text-gray-400 max-w-sm mx-auto leading-relaxed"
                    >
                      We'd love to hear about your experience. Your feedback
                      helps us improve our services.
                    </motion.p>
                  </div>

                  {/* Star Rating */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mb-6 sm:mb-8 py-4 sm:py-6 bg-gradient-to-b from-gray-50/80 to-white dark:from-gray-700/30 dark:to-gray-800/0 rounded-2xl"
                  >
                    <StarRating
                      rating={rating}
                      setRating={setRating}
                      hoveredStar={hoveredStar}
                      setHoveredStar={setHoveredStar}
                    />
                  </motion.div>

                  {/* Feedback Text */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mb-6 sm:mb-8"
                  >
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Share your thoughts{" "}
                      <span className="font-normal text-gray-400 dark:text-gray-500">
                        (optional)
                      </span>
                    </label>
                    <div className="relative">
                      <textarea
                        value={feedback}
                        onChange={(e) => {
                          if (e.target.value.length <= MAX_CHARS) {
                            setFeedback(e.target.value);
                          }
                        }}
                        placeholder="Tell us what you loved or what we can improve…"
                        rows={4}
                        className="feedback-textarea w-full px-4 py-3 sm:py-3.5 border border-gray-200 dark:border-gray-600 rounded-xl sm:rounded-2xl bg-gray-50/50 dark:bg-gray-700/50 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 dark:focus:border-blue-500 transition-all duration-300 text-sm sm:text-base"
                      />
                      <div className="flex items-center justify-end mt-1.5 px-1">
                        <span
                          className={`text-xs transition-colors ${
                            charCount > MAX_CHARS * 0.9
                              ? "text-amber-500"
                              : "text-gray-400 dark:text-gray-500"
                          }`}
                        >
                          {charCount}/{MAX_CHARS}
                        </span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <motion.button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting || !rating}
                      whileHover={
                        !isSubmitting && rating ? { scale: 1.01 } : {}
                      }
                      whileTap={!isSubmitting && rating ? { scale: 0.98 } : {}}
                      className={`w-full py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-semibold text-sm sm:text-base transition-all duration-300 flex items-center justify-center gap-2 ${
                        !rating
                          ? "bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                          : isSubmitting
                            ? "bg-blue-400 dark:bg-blue-600 text-white cursor-wait"
                            : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30"
                      }`}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting…</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 sm:h-5 sm:w-5" />
                          <span>Submit Feedback</span>
                        </>
                      )}
                    </motion.button>
                  </motion.div>

                  {/* Privacy Note */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.9 }}
                    className="text-center text-[11px] sm:text-xs text-gray-400 dark:text-gray-500 mt-4 sm:mt-5"
                  >
                    🔒 Your feedback is confidential and helps us serve you
                    better.
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Help text */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="text-center mt-5 sm:mt-6 text-xs sm:text-sm text-gray-400 dark:text-gray-500"
          >
            <p>
              Need help?{" "}
              <a
                href="tel:+918089090969"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                +91 8089 0909 69
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </UserLayout>
  );
};

export default BookingFeedback;
