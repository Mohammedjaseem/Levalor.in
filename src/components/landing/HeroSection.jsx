import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, ArrowDown, MapPin, Star, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { userPath } from "../../routes/routeConfig";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const navigate = useNavigate();

  const slides = [
    {
      title: "Le'valor",
      subtitle: "Hotels & Resorts",
      tagline: "Where Elegance Meets Comfort",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev1.jpeg",
      description:
        "Experience the finest in luxury hospitality across Kerala's most prestigious locations.",
    },
    {
      title: "Wayanad",
      subtitle: "Resort by Crezenta",
      tagline: "Misty Mountains, Endless Serenity",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/Media_Uploads/levalor-images/03f157d86a6947fc90ac4ca0476519f9.jpeg",
      description:
        "Nestled in the lush hills of Meppadi, surrounded by spice plantations and waterfalls.",
    },
    {
      title: "Edappal",
      subtitle: "Hotel by Crezenta",
      tagline: "Urban Luxury, Timeless Hospitality",
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev8.jpeg",
      description:
        "Strategically located near Edappal flyover with premium rooms and conference facilities.",
    },
  ];

  const properties = [
    {
      name: "Le'valor Resort Wayanad",
      location: "Meppadi, Wayanad",
      type: "Mountain Resort",
      rating: 4.6,
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/Media_Uploads/levalor-images/ccc4f865b5b04a21ab3d527435609fa0.jpeg",
      tag: "Most Loved",
      tagColor: "from-emerald-500 to-teal-600",
      path: userPath.propertyWayanad,
    },
    {
      name: "Le'valor Hotel Edappal",
      location: "Edappal, Malappuram",
      type: "Premium Hotel",
      rating: 4.1,
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev4.jpeg",
      tag: "City Center",
      tagColor: "from-blue-500 to-indigo-600",
      path: userPath.propertyEdappal,
    },
    {
      name: "Le'valor Hotel Thrissur",
      location: "Thrissur, Kerala",
      type: "Coming Soon",
      rating: null,
      image:
        "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev5.jpeg",
      tag: "Opening 2026",
      tagColor: "from-amber-500 to-orange-600",
      path: userPath.propertyThrissur,
      comingSoon: true,
    },
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-900"
    >
      {/* Permanent dark base — prevents white flash during slide transitions */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900" />

      {/* Background Slideshow — crossfade (no mode="wait") */}
      <AnimatePresence>
        <motion.div
          key={activeSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('${slides[activeSlide].image}')`,
            transform: `translateY(${scrollY * 0.4}px)`,
          }}
        />
      </AnimatePresence>

      {/* Strong dark overlay — keeps text readable on every image */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-blue-950/60 to-black/80" />
      <div className="absolute inset-0 bg-black/30" />

      {/* Slide Indicators */}
      <div className="absolute top-1/2 right-4 sm:right-8 -translate-y-1/2 z-20 hidden md:flex flex-col gap-3">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`w-1 rounded-full transition-all duration-500 ${
              activeSlide === idx
                ? "h-12 bg-yellow-400"
                : "h-6 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 pt-28 pb-16 sm:pt-32 lg:pt-24">
        {/* Top Heading Block */}
        <div className="text-center text-white mb-12 lg:mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-block mb-5"
          >
            <div className="bg-yellow-500/20 backdrop-blur-md border border-yellow-400/30 rounded-full px-5 py-2">
              <span className="text-yellow-300 font-semibold text-xs sm:text-sm tracking-[0.2em] uppercase">
                ⭐ Luxury Hospitality in Kerala
              </span>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`title-${activeSlide}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-3 leading-none tracking-tight">
                <span className="block bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent drop-shadow-2xl">
                  {slides[activeSlide].title}
                </span>
                <span className="block text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-light mt-2 text-blue-50">
                  {slides[activeSlide].subtitle}
                </span>
              </h1>
              <p className="text-lg sm:text-2xl md:text-3xl font-light mt-4 text-blue-100">
                {slides[activeSlide].tagline}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mt-8"
          >
            <button
              onClick={() => navigate(userPath.booking)}
              className="group relative inline-flex items-center bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-600 hover:to-amber-700 text-white font-bold py-3.5 px-8 sm:px-10 rounded-full text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Book Your Stay
              <ArrowRight
                className="ml-2 group-hover:translate-x-1 transition-transform"
                size={20}
              />
            </button>

            <a
              href="tel:+918089090969"
              className="inline-flex items-center bg-white/10 backdrop-blur-md hover:bg-white/20 border-2 border-white/30 text-white font-semibold py-3.5 px-8 sm:px-10 rounded-full text-base sm:text-lg transition-all duration-300 shadow-xl"
            >
              <Phone className="mr-2" size={20} />
              +91 8089 0909 69
            </a>
          </motion.div>
        </div>

        {/* Property Cards — Showcase BOTH properties */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 max-w-6xl mx-auto"
        >
          {properties.map((property, idx) => (
            <motion.button
              key={property.name}
              whileHover={{ y: -8 }}
              onClick={() => navigate(property.path)}
              className="group relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl text-left transition-all duration-300 hover:shadow-yellow-500/20 hover:shadow-2xl"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src={property.image}
                alt={property.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Tag */}
              <div
                className={`absolute top-4 left-4 bg-gradient-to-r ${property.tagColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg`}
              >
                {property.tag}
              </div>

              {property.rating && (
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-2.5 py-1 rounded-full flex items-center gap-1 shadow-lg">
                  <Star
                    className="text-amber-500"
                    size={14}
                    fill="currentColor"
                  />
                  <span className="font-bold text-xs text-gray-900">
                    {property.rating}
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 text-white">
                <div className="flex items-center gap-1.5 text-yellow-300 text-xs sm:text-sm font-semibold mb-2 uppercase tracking-wider">
                  <MapPin size={14} />
                  {property.location}
                </div>
                <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1 group-hover:text-yellow-300 transition-colors">
                  {property.name}
                </h3>
                <p className="text-sm text-blue-100 mb-4">{property.type}</p>
                <div className="flex items-center gap-2 text-yellow-300 font-semibold text-sm group-hover:gap-3 transition-all">
                  {property.comingSoon ? "Preview" : "Explore"}
                  <ArrowRight
                    size={16}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        onClick={scrollToAbout}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/80 hover:text-yellow-400 transition-colors cursor-pointer z-20 hidden lg:block"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown size={28} />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
