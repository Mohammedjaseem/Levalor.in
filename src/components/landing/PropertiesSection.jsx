import React from "react";
import { motion } from "framer-motion";
import { MapPin, ArrowRight, Star } from "lucide-react";

const PropertiesSection = () => {
  const properties = [
    {
      id: 1,
      name: "Le'valor Resorts by Crezenta",
      location: "Wayanad",
      type: "Resort",
      description:
        "Nestled in the lush hills of Wayanad, experience tranquility and luxury amidst nature's embrace. Perfect for romantic getaways and family retreats.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev3.jpeg",
      features: ["Mountain Views", "Spa & Wellness", "Nature Trails", "Pool"],
      rating: 4.9,
    },
    {
      id: 2,
      name: "Le'valor Hotels by Crezenta",
      location: "Edappal",
      type: "Hotel",
      description:
        "Strategically located in the heart of Edappal, offering premium accommodation with exceptional dining and business facilities.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev4.jpeg",
      features: [
        "Prime Location",
        "Conference Hall",
        "Multi-Cuisine",
        "Business Center",
      ],
      rating: 4.8,
    },
    {
      id: 3,
      name: "Le'valor Hotels by Crezenta",
      location: "Thrissur",
      type: "Hotel",
      description:
        "Experience the cultural richness of Thrissur while enjoying world-class hospitality and modern amenities in the cultural capital of Kerala.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev5.jpeg",
      features: [
        "Cultural Heritage",
        "Fine Dining",
        "Event Spaces",
        "City Center",
      ],
      rating: 4.9,
    },
  ];

  return (
    <section
      id="properties"
      className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 relative overflow-hidden"
    >
      {/* Decorative Background */}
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
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 dark:from-yellow-400 dark:to-yellow-600 bg-clip-text text-transparent mb-6">
            Our Properties
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Discover our collection of premium properties across Kerala's most
            sought-after destinations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group bg-white dark:bg-gray-900 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
            >
              {/* Image Container */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={property.image}
                  alt={property.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Type Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {property.type}
                </div>

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
                  <Star
                    className="text-yellow-500"
                    size={16}
                    fill="currentColor"
                  />
                  <span className="font-bold text-gray-900">
                    {property.rating}
                  </span>
                </div>

                {/* Location Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center text-white mb-2">
                    <MapPin size={20} className="mr-2" />
                    <span className="text-lg font-bold">
                      {property.location}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-blue-900 dark:text-white mb-3 group-hover:text-blue-700 dark:group-hover:text-yellow-400 transition-colors duration-300">
                  {property.name}
                </h3>

                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed line-clamp-3">
                  {property.description}
                </p>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {property.features.map((feature, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-3 py-1.5 rounded-full text-sm font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* CTA Button */}
                {/* <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center group shadow-lg hover:shadow-xl">
                  <span>Explore Property</span>
                  <ArrowRight
                    className="ml-2 group-hover:translate-x-1 transition-transform duration-300"
                    size={20}
                  />
                </button> */}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        {/* <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button className="inline-flex items-center bg-white dark:bg-gray-900 hover:bg-gray-50 dark:hover:bg-gray-800 text-blue-900 dark:text-white font-bold py-4 px-10 rounded-full border-2 border-blue-900 dark:border-yellow-400 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
            View All Properties
            <ArrowRight className="ml-2" size={20} />
          </button>
        </motion.div> */}
      </div>
    </section>
  );
};

export default PropertiesSection;
