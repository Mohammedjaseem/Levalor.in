import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Star, Building, ChevronRight, Sparkles } from "lucide-react";
import organization from "../../constants/organizations";
import UserLayout from "../../components/layout/UserLayout";

const Booking = () => {
  const navigate = useNavigate();

  const properties = [
    {
      id: organization.LHE,
      name: "Le'valor Hotel Edappal",
      location: "Edappal, Kerala",
      type: "Hotel",
      description:
        "Strategically located in the heart of Edappal, offering premium accommodation with exceptional dining and business facilities.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev4.jpeg",
      features: [
        "Prime Location",
        "Conference Hall",
        "Multi-Cuisine Restaurant",
        "Business Center",
      ],
      rating: 4.8,
      status: "available",
    },
    {
      id: organization.LRW,
      name: "Le'valor Resort Wayanad",
      location: "Meppadi, Kerala",
      type: "Resort",
      description:
        "Nestled in the lush hills of Wayanad, experience tranquility and luxury amidst nature's embrace. Perfect for romantic getaways and family retreats.",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/Media_Uploads/levalor-images/ccc4f865b5b04a21ab3d527435609fa0.jpeg",
      features: [
        "Mountain Views",
        "Spa & Wellness",
        "Nature Trails",
        "Pool",
        "Event Spaces",
      ],
      rating: 4.9,
      status: "available",
    },
    {
      id: organization.LHT,
      name: "Le'valor Hotel Thrissur",
      location: "Thrissur, Kerala",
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
      status: "coming_soon",
    },
  ];

  const handlePropertyClick = (property) => {
    if (property.status === "available") {
      navigate(`/booking/${property.id}`);
    }
  };

  return (
    <UserLayout
      showFooter={true}
      showFloatingButton={false}
      useBookingHeader={true}
    >
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto">
          {/* Hero Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-10 sm:mb-14"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-3 tracking-tight">
              Choose Your{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-yellow-400 dark:to-amber-500 bg-clip-text text-transparent">
                Perfect Stay
              </span>
            </h1>
            <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              Select from our curated collection of premium properties across
              Kerala
            </p>
          </motion.div>

          {/* Properties Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
            {properties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className={`group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl overflow-hidden transition-all duration-300 ${
                  property.status === "coming_soon"
                    ? "opacity-80 cursor-not-allowed"
                    : "cursor-pointer"
                }`}
                onClick={() => handlePropertyClick(property)}
              >
                {/* Image */}
                <div className="relative h-52 sm:h-56 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.name}
                    className={`w-full h-full object-cover transition-transform duration-500 ${
                      property.status === "available"
                        ? "group-hover:scale-105"
                        : ""
                    }`}
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                  {property.status === "coming_soon" && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center backdrop-blur-[2px]">
                      <span className="text-white text-base font-bold bg-amber-500 px-5 py-2 rounded-lg shadow-lg">
                        Coming Soon
                      </span>
                    </div>
                  )}

                  {/* Rating badge */}
                  <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
                    <Star
                      className="text-amber-500"
                      size={14}
                      fill="currentColor"
                    />
                    <span className="font-bold text-sm text-gray-900">
                      {property.rating}
                    </span>
                  </div>

                  {/* Type badge */}
                  <div className="absolute top-3 left-3 bg-blue-600/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {property.type}
                  </div>

                  {/* Location at bottom of image */}
                  <div className="absolute bottom-3 left-3 flex items-center text-white/90 text-sm">
                    <MapPin size={14} className="mr-1 flex-shrink-0" />
                    <span>{property.location}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white mb-2 line-clamp-1">
                    {property.name}
                  </h3>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                    {property.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {property.features.map((feature, idx) => (
                      <span
                        key={idx}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2.5 py-1 rounded-md text-xs font-medium"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Action */}
                  <button
                    className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                      property.status === "available"
                        ? "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-md hover:shadow-lg active:scale-[0.98]"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed"
                    }`}
                    disabled={property.status === "coming_soon"}
                  >
                    {property.status === "available" ? (
                      <>
                        View Rooms & Prices
                        <ChevronRight className="h-4 w-4" />
                      </>
                    ) : (
                      "Coming Soon"
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Help Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-10 sm:mt-14 bg-gradient-to-r from-blue-600 to-indigo-700 dark:from-blue-800 dark:to-indigo-900 rounded-2xl p-6 sm:p-8 text-white"
          >
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-1">
                  Need Help with Booking?
                </h3>
                <p className="text-blue-100 text-sm sm:text-base">
                  Our team is available 24/7 to assist you with your reservation
                </p>
              </div>
              <a
                href="tel:+918089090969"
                className="inline-flex items-center bg-white text-blue-700 hover:bg-blue-50 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base flex-shrink-0"
              >
                <Building className="mr-2 h-5 w-5" />
                +91 8089 0909 69
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </UserLayout>
  );
};

export default Booking;
