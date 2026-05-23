import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, MapPin } from "lucide-react";
import {
  levalorEdappalImages,
  levalorWayanadImages,
} from "../../assets/links/imageLinks";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");

  const allImages = useMemo(() => {
    const wayanad = levalorWayanadImages.map((img) => ({
      ...img,
      property: "Wayanad",
      uniqueId: `wayanad-${img.id}`,
    }));
    const edappal = levalorEdappalImages.map((img) => ({
      ...img,
      property: "Edappal",
      uniqueId: `edappal-${img.id}`,
    }));
    return [...wayanad, ...edappal];
  }, []);

  const filters = ["All", "Wayanad", "Edappal"];

  const filteredImages =
    filter === "All"
      ? allImages
      : allImages.filter((img) => img.property === filter);

  const openModal = (index) => {
    const globalIndex = allImages.findIndex(
      (img) => img.uniqueId === filteredImages[index].uniqueId,
    );
    setSelectedImage(globalIndex);
  };

  const closeModal = () => setSelectedImage(null);
  const nextImage = () =>
    setSelectedImage((selectedImage + 1) % allImages.length);
  const prevImage = () =>
    setSelectedImage(
      selectedImage === 0 ? allImages.length - 1 : selectedImage - 1,
    );

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-yellow-600 dark:text-yellow-400 font-semibold tracking-[0.2em] text-sm uppercase mb-3 block">
            Visual Journey
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-white mb-5">
            Our Gallery
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-6 rounded-full" />
          <p className="text-base sm:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            A glimpse of luxury, comfort, and natural beauty across our
            properties
          </p>

          <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
            {filters.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 sm:px-6 py-2 sm:py-2.5 rounded-full text-sm font-semibold transition-all ${
                  filter === cat
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-2 text-xs opacity-75">
                    (
                    {cat === "Wayanad"
                      ? levalorWayanadImages.length
                      : levalorEdappalImages.length}
                    )
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">
          <AnimatePresence mode="wait">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.uniqueId}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl shadow-md hover:shadow-2xl transition-all transform hover:-translate-y-1"
                onClick={() => openModal(index)}
                style={{ aspectRatio: "1 / 1" }}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-center text-white p-3">
                  <ZoomIn
                    size={28}
                    className="mb-2 transform scale-0 group-hover:scale-100 transition-transform"
                  />
                  <p className="text-xs sm:text-sm font-bold text-center line-clamp-2">
                    {image.alt}
                  </p>
                </div>

                {/* Property tag */}
                <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full flex items-center gap-1">
                  <MapPin size={10} className="text-blue-600" />
                  <span className="text-[10px] sm:text-xs font-bold text-blue-900">
                    {image.property}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
            onClick={closeModal}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white bg-white/10 backdrop-blur-md p-3 rounded-full hover:bg-white/20 z-10"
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
              src={allImages[selectedImage].src}
              alt={allImages[selectedImage].alt}
              className="max-w-full max-h-[85vh] object-contain rounded-xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/60 backdrop-blur-md px-6 py-3 rounded-full text-white text-sm flex items-center gap-2">
              <MapPin size={14} className="text-yellow-400" />
              <span className="font-semibold">
                {allImages[selectedImage].property}
              </span>
              <span className="text-white/50">|</span>
              <span>
                {selectedImage + 1} / {allImages.length}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
