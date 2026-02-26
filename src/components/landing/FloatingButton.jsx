import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

const FloatingButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-3">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/918089090969"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300"
        title="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
          Chat on WhatsApp
        </span>
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-25" />
      </motion.a>

      {/* Call Button */}
      <motion.a
        href="tel:+918089090969"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="group relative bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300"
        title="Call Now"
      >
        <Phone size={28} />
        <span className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-yellow-600 text-white px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl">
          Call Now
        </span>
        {/* Pulse Animation */}
        <span className="absolute inset-0 rounded-full bg-yellow-400 animate-ping opacity-25" />
      </motion.a>
    </div>
  );
};

export default FloatingButton;
