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
  Building2,
  Utensils,
  Wifi,
  Car,
  Coffee,
  Briefcase,
  Bell,
  Bath,
  Users,
  Sparkles,
  Calendar,
} from "lucide-react";
import UserLayout from "../../components/layout/UserLayout";
import { levalorEdappalImages } from "../../assets/links/imageLinks";
import organization from "../../constants/organizations";

const LevalorEdappal = () => {
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");

  const highlights = [
    { icon: Building2, label: "Prime Location", desc: "Near Edappal Flyover" },
    {
      icon: Briefcase,
      label: "Business Ready",
      desc: "Conference & meeting halls",
    },
    {
      icon: Utensils,
      label: "Multi-Cuisine",
      desc: "Indian, Continental & more",
    },
    { icon: Coffee, label: "Free Breakfast", desc: "Complimentary buffet" },
  ];

  const amenities = [
    { icon: Wifi, label: "High-Speed Wi-Fi" },
    { icon: Car, label: "Ample Parking" },
    { icon: Utensils, label: "Multi-Cuisine Restaurant" },
    { icon: Briefcase, label: "Conference Hall" },
    { icon: Bath, label: "Hot Tub" },
    { icon: Bell, label: "24/7 Room Service" },
    { icon: Users, label: "Banquet Facilities" },
    { icon: Coffee, label: "Complimentary Breakfast" },
    { icon: Sparkles, label: "Laundry Service" },
  ];

  const roomTypes = [
    {
      name: "Standard Deluxe",
      description: "Elegant rooms with all modern comforts and city view",
      features: ["Queen Bed", "AC", '55" TV', "Mini Bar"],
      image: levalorEdappalImages[2].src,
    },
    {
      name: "Executive Suite",
      description:
        "Spacious suites with separate living area, ideal for business travelers",
      features: ["King Bed", "Work Desk", "Sofa Area", "Premium Bath"],
      image: levalorEdappalImages[0].src,
    },
    {
      name: "Family Room",
      description:
        "Roomy accommodations perfect for families with all amenities",
      features: ["2 Beds", "Extra Space", "Family Friendly", "Hot Water"],
      image: levalorEdappalImages[4].src,
    },
  ];

  const nearbyAttractions = [
    { name: "Edappal Bridge", distance: "0.2 km", type: "Landmark" },
    { name: "Bharathapuzha River", distance: "1 km", type: "Nature" },
    { name: "Guruvayur Temple", distance: "35 km", type: "Pilgrimage" },
    { name: "Tirur Railway Station", distance: "18 km", type: "Transport" },
    { name: "Calicut Airport", distance: "55 km", type: "Airport" },
    { name: "Thirunavaya Temple", distance: "12 km", type: "Heritage" },
  ];

  const openLightbox = (idx) => setSelectedImage(idx);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () =>
    setSelectedImage((selectedImage + 1) % levalorEdappalImages.length);
  const prevImage = () =>
    setSelectedImage(
      selectedImage === 0 ? levalorEdappalImages.length - 1 : selectedImage - 1,
    );

  return (
    <UserLayout showFooter={true} showFloatingButton={false}>
      <div className="min-h-screen bg-white dark:bg-gray-950">
        {/* Hero */}
        <section className="relative h-[70vh] sm:h-[80vh] flex items-end overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.4), rgba(15, 23, 42, 0.85)), url('${levalorEdappalImages[1].src}')`,
            }}
          />
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pb-12 sm:pb-16 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-blue-500/20 backdrop-blur-md border border-blue-400/30 rounded-full px-4 py-1.5 mb-4">
                <Building2 size={16} className="text-blue-300" />
                <span className="text-blue-200 text-xs sm:text-sm font-semibold uppercase tracking-wider">
                  Premium Hotel
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold mb-3 leading-tight">
                Le'valor Hotel
                <span className="block text-2xl sm:text-4xl lg:text-5xl font-light text-blue-200 mt-2">
                  Edappal by Crezenta
                </span>
              </h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-5 mt-4">
                <div className="flex items-center gap-2 text-blue-100">
                  <MapPin size={18} />
                  <span className="text-sm sm:text-base">
                    Calicut Road, Edappal, Malappuram
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-sm px-3 py-1 rounded-full">
                  <Star
                    size={16}
                    className="text-amber-400"
                    fill="currentColor"
                  />
                  <span className="font-bold text-sm">4.1</span>
                  <span className="text-xs text-blue-100">(227+ reviews)</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <button
                  onClick={() =>
                    navigate(`/booking/${organization?.LHE || 15}`)
                  }
                  className="bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Book This Hotel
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
                        ? "bg-blue-600 text-white shadow-lg"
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
              >
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-6">
                  Premium Comfort in the Heart of Edappal
                </h2>
                <div className="space-y-4 text-gray-700 dark:text-gray-300 text-base sm:text-lg leading-relaxed">
                  <p>
                    Strategically positioned right beside the{" "}
                    <strong>Edappal flyover on Calicut Road</strong>, Le'valor
                    Hotel by Crezenta delivers a refined urban hospitality
                    experience for business and leisure travelers alike.
                  </p>
                  <p>
                    With well-appointed rooms, conference facilities, a
                    multi-cuisine restaurant serving authentic Malabar
                    specialities, and complimentary breakfast — every detail is
                    designed to make your stay seamless and memorable.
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
                        className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-4 sm:p-5"
                      >
                        <Icon
                          className="text-blue-600 dark:text-blue-400 mb-2"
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
                className="grid grid-cols-2 gap-4"
              >
                <div className="space-y-4">
                  <img
                    src={levalorEdappalImages[0].src}
                    alt="Lobby"
                    className="rounded-2xl shadow-lg w-full h-48 sm:h-64 object-cover"
                  />
                  <img
                    src={levalorEdappalImages[5].src}
                    alt="Conference"
                    className="rounded-2xl shadow-lg w-full h-36 sm:h-48 object-cover"
                  />
                </div>
                <div className="space-y-4 mt-8">
                  <img
                    src={levalorEdappalImages[2].src}
                    alt="Room"
                    className="rounded-2xl shadow-lg w-full h-36 sm:h-48 object-cover"
                  />
                  <img
                    src={levalorEdappalImages[6].src}
                    alt="Wellness"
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
                Find Your Perfect Room
              </h2>
              <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                Premium accommodations for every type of traveler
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
                          className="bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2.5 py-1 rounded-md text-xs font-medium"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                    <button
                      onClick={() =>
                        navigate(`/booking/${organization?.LHE || 15}`)
                      }
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2"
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
                Hotel Amenities
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Thoughtful facilities for an exceptional stay
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {amenities.map((a, i) => {
                const Icon = a.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-5 sm:p-6 flex items-center gap-3 sm:gap-4 hover:shadow-lg transition-all"
                  >
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md flex-shrink-0">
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
                Inside Le'valor Edappal
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {levalorEdappalImages.map((img, idx) => (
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

        {/* Location */}
        <section id="location" className="py-16 sm:py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-10 items-start">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 dark:text-white mb-6">
                  Location & Nearby
                </h2>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="text-blue-600 dark:text-blue-400 mt-1"
                      size={24}
                    />
                    <div>
                      <h3 className="font-bold text-blue-900 dark:text-white mb-1">
                        Le'valor Hotel Edappal
                      </h3>
                      <p className="text-sm text-gray-700 dark:text-gray-300">
                        Crescent Plaza, 14/1540, Calicut Road, Edappal,
                        Malappuram - 679576
                      </p>
                    </div>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-4">
                  Nearby Landmarks
                </h3>
                <div className="space-y-3">
                  {nearbyAttractions.map((place, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-blue-300 transition-colors"
                    >
                      <div>
                        <p className="font-semibold text-blue-900 dark:text-white text-sm">
                          {place.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {place.type}
                        </p>
                      </div>
                      <span className="text-blue-600 dark:text-blue-400 font-bold text-sm">
                        {place.distance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-2xl h-[500px]">
                <iframe
                  title="Le'valor Edappal Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.5!2d76.0!3d10.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sEdappal!5e0!3m2!1sen!2sin!4v1610000000000"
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
        <section className="py-16 sm:py-20 bg-gradient-to-br from-blue-700 via-indigo-700 to-blue-800 text-white px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Reserve Your Edappal Stay
            </h2>
            <p className="text-blue-100 mb-8 text-lg">
              Comfort, convenience, and complimentary breakfast — all waiting
              for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate(`/booking/${organization?.LHE || 15}`)}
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
                src={levalorEdappalImages[selectedImage].src}
                alt={levalorEdappalImages[selectedImage].alt}
                className="max-w-full max-h-[85vh] object-contain rounded-xl"
                onClick={(e) => e.stopPropagation()}
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full text-white text-sm">
                {selectedImage + 1} / {levalorEdappalImages.length} —{" "}
                {levalorEdappalImages[selectedImage].alt}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </UserLayout>
  );
};

export default LevalorEdappal;
