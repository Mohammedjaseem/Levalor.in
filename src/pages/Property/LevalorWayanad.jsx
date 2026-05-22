import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  MapPin,
  Phone,
  Star,
  ChevronRight,
  X,
  ChevronLeft,
  Mountain,
  Waves,
  Utensils,
  Wifi,
  Car,
  Coffee,
  TreePine,
  Sparkles,
  Calendar,
  Users,
  Award,
  Camera,
} from "lucide-react";
import UserLayout from "../../components/layout/UserLayout";
import { levalorWayanadImages } from "../../assets/links/imageLinks";
import { userPath } from "../../routes/routeConfig";
import organization from "../../constants/organizations";

const LevalorWayanad = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const highlights = [
    { icon: Mountain, label: "Mountain Views", desc: "Misty Western Ghats" },
    { icon: Waves, label: "Swimming Pool", desc: "Outdoor pool with view" },
    { icon: TreePine, label: "Nature Trails", desc: "Walks & trekking" },
    { icon: Utensils, label: "BBQ & Dining", desc: "Multi-cuisine restaurant" },
  ];

  const amenities = [
    { icon: Waves, label: "Swimming Pool" },
    { icon: Utensils, label: "Multi-Cuisine Restaurant" },
    { icon: Wifi, label: "Free Wi-Fi" },
    { icon: Car, label: "Free Parking" },
    { icon: Coffee, label: "Welcome Drinks" },
    { icon: TreePine, label: "Garden & Lawns" },
    { icon: Users, label: "Kids Play Area" },
    { icon: Sparkles, label: "Bonfire Nights" },
    { icon: Award, label: "Event Spaces" },
  ];

  const roomTypes = [
    {
      name: "Deluxe Room",
      description: "Comfortable rooms with modern amenities and resort views",
      features: ["King/Twin Bed", "AC", "TV", "Mini Bar"],
      image: levalorWayanadImages[9]?.src,
    },
    {
      name: "Premium Cottage",
      description: "Private cottages with balcony and mountain views",
      features: [
        "Private Balcony",
        "Mountain View",
        "Sitting Area",
        "Premium Bath",
      ],
      image: levalorWayanadImages[1]?.src,
    },
    {
      name: "Family Villa",
      description: "Spacious villas perfect for families with children",
      features: ["2 Bedrooms", "Living Room", "Garden Access", "Kids Friendly"],
      image: levalorWayanadImages[8]?.src,
    },
  ];

  const nearbyAttractions = [
    { name: "Soochipara Falls", distance: "8 km", type: "Waterfall" },
    { name: "Meenmutty Falls", distance: "12 km", type: "Waterfall" },
    { name: "Chembra Peak", distance: "5 km", type: "Trekking" },
    { name: "Edakkal Caves", distance: "25 km", type: "Heritage" },
    { name: "Banasura Sagar Dam", distance: "35 km", type: "Landmark" },
    { name: "Tea Plantations", distance: "2 km", type: "Nature" },
  ];

  const openLightbox = (idx) => setSelectedImage(idx);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () =>
    setSelectedImage((selectedImage + 1) % levalorWayanadImages.length);
  const prevImage = () =>
    setSelectedImage(
      selectedImage === 0 ? levalorWayanadImages.length - 1 : selectedImage - 1,
    );

  return (
    <UserLayout showFooter={true} showFloatingButton={false}>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero */}
        <section className="relative h-[70vh] sm:h-[80vh] flex items-end overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.8)), url('${levalorWayanadImages[2].src}')`,
            }}
          />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 sm:pb-16 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 backdrop-blur-md border border-emerald-400/30 rounded-full px-4 py-1.5 mb-4">
                <Mountain size={16} className="text-emerald-300" />
                <span className="text-emerald-200 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                  Mountain Resort
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold mb-3 leading-tight">
                Le'valor Resort
                <span className="block text-2xl sm:text-4xl lg:text-5xl font-light text-emerald-200 mt-2">
                  Wayanad by Crezenta
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-4">
                <div className="flex items-center gap-2 text-blue-100">
                  <MapPin size={18} />
                  <span className="text-sm sm:text-base">
                    Meppadi, Wayanad, Kerala
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star
                    size={16}
                    className="text-amber-400"
                    fill="currentColor"
                  />
                  <span className="font-bold text-sm">4.6</span>
                  <span className="text-xs text-blue-100">(1,141 reviews)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  onClick={() =>
                    navigate(`/booking/${organization?.LRW || 16}`)
                  }
                  className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Book This Resort
                  <ChevronRight size={20} />
                </button>
                <a
                  href="tel:+918089090969"
                  className="bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/30 text-white font-semibold py-3.5 px-8 rounded-xl flex items-center justify-center gap-2"
                >
                  <Phone size={20} />
                  +91 8089 0909 69
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Tab Navigation */}
        <div className="sticky top-16 sm:top-20 z-30 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
            <div className="flex gap-2 sm:gap-6 py-3 sm:py-4 min-w-max">
              {["overview", "rooms", "amenities", "gallery", "location"].map(
                (tab) => (
                  <button
                    key={tab}
                    onClick={() => {
                      setActiveTab(tab);
                      document
                        .getElementById(tab)
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-semibold capitalize transition-all whitespace-nowrap ${
                      activeTab === tab
                        ? "bg-emerald-600 text-white shadow-lg"
                        : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Overview */}
        <section id="overview" className="py-16 sm:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-6">
                  A Mountain Sanctuary Awaits
                </h2>
                <div className="space-y-4 text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
                  <p>
                    Tucked away in the misty hills of{" "}
                    <strong>Meppadi, Wayanad</strong>, Le'valor Resort by
                    Crezenta offers an unparalleled escape into nature's
                    embrace. Surrounded by emerald tea plantations and
                    overlooking the lush valleys of the Western Ghats, every
                    moment here feels like poetry.
                  </p>
                  <p>
                    Whether you're seeking romance, family bonding, or solitude,
                    our cottages, villas, and deluxe rooms — each thoughtfully
                    designed with private balconies — open onto views that will
                    stay with you forever.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-8">
                  {highlights.map((h, i) => {
                    const Icon = h.icon;
                    return (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-4 sm:p-5"
                      >
                        <Icon
                          className="text-emerald-600 dark:text-emerald-400 mb-2"
                          size={28}
                        />
                        <h4 className="font-bold text-blue-900 dark:text-white text-sm sm:text-base mb-1">
                          {h.label}
                        </h4>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                          {h.desc}
                        </p>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <img
                    src={levalorWayanadImages[7].src}
                    alt="Pool"
                    className="rounded-2xl shadow-lg w-full h-48 sm:h-64 object-cover"
                  />
                  <img
                    src={levalorWayanadImages[5].src}
                    alt="Dining"
                    className="rounded-2xl shadow-lg w-full h-36 sm:h-48 object-cover"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img
                    src={levalorWayanadImages[3].src}
                    alt="Room"
                    className="rounded-2xl shadow-lg w-full h-36 sm:h-48 object-cover"
                  />
                  <img
                    src={levalorWayanadImages[10].src}
                    alt="Misty view"
                    className="rounded-2xl shadow-lg w-full h-48 sm:h-64 object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Rooms */}
        <section
          id="rooms"
          className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900 px-4"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-4">
                Choose Your Retreat
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                From cozy deluxe rooms to spacious family villas — find your
                perfect space
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {roomTypes.map((room, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1"
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-52 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-2">
                      {room.name}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      {room.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {room.features.map((f, idx) => (
                        <span
                          key={idx}
                          className="bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-2.5 py-1 rounded-md text-xs font-medium"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        navigate(`/booking/${organization?.LRW || 16}`)
                      }
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      Check Availability
                      <ChevronRight size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section id="amenities" className="py-16 sm:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-4">
                Resort Amenities
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Everything you need for a perfect stay
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
              {amenities.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-5 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-md flex-shrink-0">
                      <Icon className="text-white" size={24} />
                    </div>
                    <span className="font-semibold text-blue-900 dark:text-white text-sm sm:text-base">
                      {a.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section
          id="gallery"
          className="py-16 sm:py-20 bg-gray-50 dark:bg-gray-900 px-4"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-4">
                Gallery
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Step inside Le'valor Wayanad
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {levalorWayanadImages.map((img, idx) => (
                <motion.button
                  key={img.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => openLightbox(idx)}
                  className="group relative aspect-square rounded-xl sm:rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                    <span className="text-white text-xs sm:text-sm font-semibold">
                      {img.category}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        {/* Location & Nearby */}
        <section id="location" className="py-16 sm:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-6">
                  Location & Nearby
                </h2>
                <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl p-6 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="text-emerald-600 dark:text-emerald-400 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-bold text-blue-900 dark:text-white mb-1">
                        Le'valor Resort Wayanad
                      </h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Rippon, Meppadi, Wayanad, Kerala - 673577
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-4">
                  Nearby Attractions
                </h3>
                <div className="space-y-3">
                  {nearbyAttractions.map((place, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-emerald-300 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-blue-900 dark:text-white text-sm">
                          {place.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {place.type}
                        </p>
                      </div>
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold text-sm">
                        {place.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                <iframe
                  title="Le'valor Wayanad Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3911.6!2d76.13!3d11.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTHCsDMzJzAwLjAiTiA3NsKwMDcnNDguMCJF!5e0!3m2!1sen!2sin!4v1610000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 sm:py-20 bg-gradient-to-br from-emerald-700 via-teal-700 to-emerald-800 text-white px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Begin Your Wayanad Story
            </h2>
            <p className="text-emerald-100 mb-8 text-lg">
              Reserve your retreat. Wake up to mountains. Sleep under the stars.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate(`/booking/${organization?.LRW || 16}`)}
                className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 font-bold py-4 px-8 rounded-xl shadow-xl transition-all transform hover:scale-105"
              >
                Book Now
              </button>
              <a
                href="tel:+918089090969"
                className="bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/40 text-white font-semibold py-4 px-8 rounded-xl flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Call to Reserve
              </a>
            </div>
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4"
              onClick={closeLightbox}
            >
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20"
              >
                <X size={28} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20"
              >
                <ChevronLeft size={28} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20"
              >
                <ChevronRight size={28} />
              </button>
              <motion.img
                key={selectedImage}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                src={levalorWayanadImages[selectedImage].src}
                alt={levalorWayanadImages[selectedImage].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full text-white text-sm">
                {selectedImage + 1} / {levalorWayanadImages.length} —{" "}
                {levalorWayanadImages[selectedImage].alt}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </UserLayout>
  );
};

export default LevalorWayanad;
