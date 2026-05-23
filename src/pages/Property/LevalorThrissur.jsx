import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  Sparkles,
  Bell,
  ArrowLeft,
  Calendar,
  Mail,
} from "lucide-react";
import UserLayout from "../../components/layout/UserLayout";

const LevalorThrissur = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Target: Jan 1, 2027 — adjust as needed
  useEffect(() => {
    const target = new Date("2027-01-01T00:00:00").getTime();
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNotify = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const features = [
    "Heritage-inspired architecture",
    "Fine dining restaurant",
    "Banquet & event spaces",
    "Modern business center",
    "Spa & wellness center",
    "Rooftop lounge",
  ];

  return (
    <UserLayout showFooter={true} showFloatingButton={false}>
      <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 dark:from-gray-900 dark:via-gray-950 dark:to-black">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-30"
          style={{
            backgroundImage: `url('https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev5.jpeg')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/80 dark:to-gray-950/90" />

        {/* Decorative orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400/30 rounded-full filter blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-orange-400/30 rounded-full filter blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-4 py-20 sm:py-28">
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-amber-600 transition-colors mb-8 text-sm font-semibold"
          >
            <ArrowLeft size={18} />
            Back to Home
          </motion.button>

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-full px-5 py-2 shadow-lg">
              <Sparkles size={16} />
              <span className="font-bold text-sm tracking-wider uppercase">
                Coming Soon
              </span>
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-blue-900 dark:text-white leading-tight mb-4">
              Le'valor Hotel
              <span className="block text-3xl sm:text-5xl lg:text-6xl bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent mt-2">
                Thrissur
              </span>
            </h1>
            <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300 text-lg">
              <MapPin size={20} />
              <span>Thrissur, Kerala — Cultural Capital</span>
            </div>
          </motion.div>

          {/* Countdown */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-4 gap-2 sm:gap-4 max-w-2xl mx-auto mb-12"
          >
            {[
              { label: "Days", value: countdown.days },
              { label: "Hours", value: countdown.hours },
              { label: "Minutes", value: countdown.minutes },
              { label: "Seconds", value: countdown.seconds },
            ].map((unit, i) => (
              <div
                key={i}
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-3 sm:p-5 shadow-xl border border-amber-200/50 dark:border-amber-700/30 text-center"
              >
                <div className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-br from-amber-500 to-orange-600 bg-clip-text text-transparent">
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-semibold uppercase mt-1">
                  {unit.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center max-w-3xl mx-auto mb-12"
          >
            <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              We're bringing Le'valor's signature hospitality to the cultural
              heart of Kerala. Our newest property in Thrissur will blend the
              city's rich heritage with contemporary luxury — featuring elegant
              rooms, fine dining, banquet spaces, and a rooftop experience that
              overlooks the cultural soul of Kerala.
            </p>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto mb-12"
          >
            {features.map((feature, i) => (
              <div
                key={i}
                className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 text-center border border-amber-200/40 dark:border-amber-700/20"
              >
                <Sparkles className="text-amber-500 mx-auto mb-2" size={20} />
                <p className="text-xs sm:text-sm font-semibold text-blue-900 dark:text-white">
                  {feature}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Notify Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-xl mx-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-md rounded-2xl p-6 sm:p-8 shadow-2xl border border-amber-200/50 dark:border-amber-700/30"
          >
            <div className="text-center mb-5">
              <Bell className="text-amber-500 mx-auto mb-2" size={28} />
              <h3 className="text-xl sm:text-2xl font-bold text-blue-900 dark:text-white mb-1">
                Be the First to Know
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Get exclusive launch offers and early booking access
              </p>
            </div>

            {submitted ? (
              <div className="text-center py-4 bg-emerald-50 dark:bg-emerald-900/30 rounded-xl text-emerald-700 dark:text-emerald-300 font-semibold">
                ✓ Thank you! We'll notify you the moment we open.
              </div>
            ) : (
              <form
                onSubmit={handleNotify}
                className="flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold px-6 py-3 rounded-xl shadow-lg transition-all whitespace-nowrap flex items-center justify-center gap-2"
                >
                  <Mail size={18} />
                  Notify Me
                </button>
              </form>
            )}
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-center mt-10"
          >
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
              For bookings at our other properties:
            </p>
            <a
              href="tel:+918089090969"
              className="inline-flex items-center gap-2 text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-bold text-lg"
            >
              <Phone size={20} />
              +91 8089 0909 69
            </a>
          </motion.div>
        </div>
      </div>
    </UserLayout>
  );
};

export default LevalorThrissur;
