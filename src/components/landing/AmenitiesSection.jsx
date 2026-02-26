import React from "react";
import { motion } from "framer-motion";
import {
  Clock,
  Car,
  Utensils,
  Bell,
  Users,
  Wifi,
  Building,
  Shirt,
  MapPin,
  Coffee,
  Dumbbell,
  Waves,
} from "lucide-react";

const AmenitiesSection = () => {
  const amenities = [
    {
      icon: Clock,
      title: "24-Hour Front Desk",
      description: "Round-the-clock assistance for all your needs",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Car,
      title: "200+ Car Parking",
      description: "Ample secure parking space for guests",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: Utensils,
      title: "Multi-Cuisine Restaurant",
      description: "Exquisite dining with diverse culinary options",
      color: "from-orange-400 to-red-600",
    },
    {
      icon: Bell,
      title: "Room Service",
      description: "24/7 in-room dining and assistance",
      color: "from-yellow-400 to-yellow-600",
    },
    {
      icon: Users,
      title: "Conference Hall",
      description: "Professional event and meeting spaces",
      color: "from-green-400 to-green-600",
    },
    {
      icon: Wifi,
      title: "Free Wi-Fi",
      description: "High-speed internet throughout the property",
      color: "from-cyan-400 to-blue-600",
    },
    {
      icon: Building,
      title: "Elevator Access",
      description: "Easy access to all floors",
      color: "from-gray-400 to-gray-600",
    },
    {
      icon: Shirt,
      title: "Laundry Service",
      description: "Professional cleaning and pressing services",
      color: "from-pink-400 to-pink-600",
    },
    {
      icon: MapPin,
      title: "Prime Locations",
      description: "Strategic locations across Kerala",
      color: "from-red-400 to-red-600",
    },
    {
      icon: Coffee,
      title: "Coffee Lounge",
      description: "Relax with premium coffee and refreshments",
      color: "from-amber-400 to-orange-600",
    },
    {
      icon: Dumbbell,
      title: "Fitness Center",
      description: "State-of-the-art gym facilities",
      color: "from-emerald-400 to-emerald-600",
    },
    {
      icon: Waves,
      title: "Swimming Pool",
      description: "Refreshing pool with stunning views",
      color: "from-sky-400 to-blue-600",
    },
  ];

  return (
    <section
      id="amenities"
      className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%, currentColor),
                           linear-gradient(45deg, currentColor 25%, transparent 25%, transparent 75%, currentColor 75%, currentColor)`,
            backgroundSize: "60px 60px",
            backgroundPosition: "0 0, 30px 30px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-white mb-6">
            Hotel Amenities
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Experience world-class facilities and services designed for your
            comfort and convenience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {amenities.map((amenity, index) => {
            const IconComponent = amenity.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="group bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 text-center hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${amenity.color} rounded-2xl text-white mb-5 shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                >
                  <IconComponent size={28} />
                </div>
                <h3 className="text-lg font-bold text-blue-900 dark:text-white mb-2 group-hover:text-blue-700 dark:group-hover:text-yellow-400 transition-colors duration-300">
                  {amenity.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
