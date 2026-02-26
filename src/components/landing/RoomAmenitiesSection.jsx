import React from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const RoomAmenitiesSection = () => {
  const roomAmenities = [
    "Premium AC Rooms",
    "Luxury Bedding & Linens",
    '55" Smart TV with Streaming',
    "Mini Bar & Refrigerator",
    "Executive Work Desk",
    "Premium Tea/Coffee Maker",
    "Spacious Attached Bathrooms",
    "Hot & Cold Water 24/7",
    "Designer Toiletries",
    "Daily Housekeeping",
    "In-Room Safe",
    "Complimentary Bottled Water",
  ];

  return (
    <section className="py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500/10 rounded-full filter blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="inline-block bg-yellow-500/20 backdrop-blur-sm border border-yellow-400/30 rounded-full px-6 py-2 mb-6">
              <span className="text-yellow-400 font-semibold text-sm tracking-wider flex items-center gap-2">
                <Sparkles size={16} />
                PREMIUM ROOM FEATURES
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Room Amenities
            </h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-400 to-yellow-600 mb-8 rounded-full" />

            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Every room at Le'valor is thoughtfully designed with premium
              amenities to ensure your stay is comfortable, convenient, and
              memorable.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {roomAmenities.map((amenity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Check
                        className="text-blue-900"
                        size={16}
                        strokeWidth={3}
                      />
                    </div>
                  </div>
                  <span className="text-blue-50 font-medium">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src="https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev6.jpeg"
                alt="Luxury Hotel Room"
                className="rounded-3xl w-full h-[600px] object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -left-6 bg-gradient-to-br from-yellow-400 to-yellow-600 text-blue-900 p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
            >
              <div className="text-3xl font-bold mb-1">Luxury</div>
              <div className="text-sm font-bold opacity-90">Accommodation</div>
              <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="text-yellow-900" size={20} />
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400/20 rounded-full filter blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-400/20 rounded-full filter blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoomAmenitiesSection;
