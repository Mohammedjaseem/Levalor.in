import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  Star,
  Mountain,
  Building2,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { userPath } from "../../routes/routeConfig";

const PropertiesSection = () => {
  const navigate = useNavigate();

  const properties = [
    {
      id: 1,
      name: "Le'valor Resort Wayanad",
      tagline: "Misty Mountain Retreat",
      location: "Meppadi, Wayanad",
      address: "Rippon, Meppadi, Wayanad - 673577",
      type: "Resort",
      typeIcon: Mountain,
      description:
        "Nestled in the lush hills of Meppadi, our Wayanad resort offers a perfect escape with private balconies, mountain views, swimming pool, and authentic Malabar cuisine. Walking distance from Soochipara Falls and tea plantations.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/Media_Uploads/levalor-images/03f157d86a6947fc90ac4ca0476519f9.jpeg",
      features: [
        "Swimming Pool",
        "Mountain View",
        "BBQ Area",
        "Kids Play Zone",
        "Game Court",
        "Cottage Stay",
      ],
      rating: 4.6,
      reviews: 1141,
      status: "available",
      path: userPath.propertyWayanad,
      gradient: "from-emerald-600 to-teal-700",
      accentColor: "emerald",
    },
    {
      id: 2,
      name: "Le'valor Hotel Edappal",
      tagline: "Urban Premium Hospitality",
      location: "Edappal, Malappuram",
      address: "Crescent Plaza, Calicut Road, Edappal - 679576",
      type: "Hotel",
      typeIcon: Building2,
      description:
        "Strategically located near Edappal flyover, this 4-star hotel blends contemporary comfort with traditional warmth. Features conference halls, multi-cuisine restaurant, complimentary breakfast, and 24-hour concierge service.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev4.jpeg",
      features: [
        "Conference Hall",
        "Multi-Cuisine",
        "Complimentary Breakfast",
        "Hot Tub",
        "Business Center",
        "24/7 Concierge",
      ],
      rating: 4.1,
      reviews: 227,
      status: "available",
      path: userPath.propertyEdappal,
      gradient: "from-blue-600 to-indigo-700",
      accentColor: "blue",
    },
    {
      id: 3,
      name: "Le'valor Hotel Thrissur",
      tagline: "Coming Soon to Kerala's Cultural Capital",
      location: "Thrissur, Kerala",
      address: "Thrissur, Kerala",
      type: "Hotel",
      typeIcon: Sparkles,
      description:
        "Our newest addition opening in 2026 will bring Le'valor's signature hospitality to the cultural heart of Kerala, featuring fine dining, event spaces, and modern amenities in the city center.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev5.jpeg",
      features: [
        "Cultural Heritage",
        "Fine Dining",
        "Event Spaces",
        "City Center",
      ],
      rating: null,
      reviews: null,
      status: "coming_soon",
      path: userPath.propertyThrissur,
      gradient: "from-amber-600 to-orange-700",
      accentColor: "amber",
    },
  ];

  return (
    <section
      id="properties"
      className="py-20 sm:py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-yellow-600 dark:text-yellow-400 font-semibold tracking-[0.2em] text-sm uppercase mb-3 block">
            Discover Our Collection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 dark:from-yellow-400 dark:to-yellow-600 bg-clip-text text-transparent mb-5">
            Our Properties
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6 rounded-full" />
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Three exceptional destinations. One promise of unforgettable
            hospitality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {properties.map((property, index) => {
            const TypeIcon = property.typeIcon;
            const isComingSoon = property.status === "coming_soon";

            return (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className={`group bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden ${
                  isComingSoon
                    ? "opacity-95"
                    : "transform hover:-translate-y-2 cursor-pointer"
                }`}
                onClick={() => navigate(property.path)}
              >
                {/* Image */}
                <div className="relative h-64 sm:h-72 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className={`w-full h-full object-cover transition-transform duration-700 ${
                      !isComingSoon ? "group-hover:scale-110" : ""
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Type Badge */}
                  <div
                    className={`absolute top-4 left-4 bg-gradient-to-r ${property.gradient} text-white px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5`}
                  >
                    <TypeIcon size={14} />
                    {property.type}
                  </div>

                  {/* Rating / Coming Soon */}
                  {property.rating ? (
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg">
                      <Star
                        className="text-amber-500"
                        size={14}
                        fill="currentColor"
                      />
                      <span className="font-bold text-sm text-gray-900">
                        {property.rating}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({property.reviews})
                      </span>
                    </div>
                  ) : (
                    <div className="absolute top-4 right-4 bg-amber-500 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg animate-pulse">
                      Opening 2026
                    </div>
                  )}

                  {/* Location overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <p className="text-yellow-300 text-xs font-semibold uppercase tracking-wider mb-1">
                      {property.tagline}
                    </p>
                    <div className="flex items-center text-white">
                      <MapPin size={16} className="mr-1.5" />
                      <span className="text-sm font-medium">
                        {property.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-blue-900 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-yellow-400 transition-colors">
                    {property.name}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-5 leading-relaxed line-clamp-3">
                    {property.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {property.features.slice(0, 4).map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-md text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                    {property.features.length > 4 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
                        +{property.features.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate(property.path);
                    }}
                    disabled={isComingSoon}
                    className={`w-full font-bold py-3.5 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn ${
                      isComingSoon
                        ? "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg hover:shadow-xl"
                    }`}
                  >
                    {isComingSoon ? "Preview Property" : "Explore Property"}
                    {!isComingSoon && (
                      <ArrowRight
                        size={18}
                        className="group-hover/btn:translate-x-1 transition-transform"
                      />
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-16 bg-gradient-to-r from-blue-900 to-indigo-900 dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 sm:p-10 text-center"
        >
          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to Book Your Perfect Stay?
          </h3>
          <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
            Compare properties, check availability, and reserve your room in
            just a few clicks.
          </p>
          <button
            onClick={() => navigate(userPath.booking)}
            className="inline-flex items-center bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-500 hover:to-amber-600 text-blue-900 font-bold py-3.5 px-8 rounded-xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
          >
            View Booking Options
            <ArrowRight className="ml-2" size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PropertiesSection;
