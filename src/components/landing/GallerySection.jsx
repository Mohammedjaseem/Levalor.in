import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState("All");

  const galleryImages = [
    {
      id: 1,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev7.jpeg",
      alt: "Le'valor Hotel Lobby",
      category: "Interior",
    },
    {
      id: 2,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev8.jpeg",
      alt: "Le'valor Resort Exterior",
      category: "Exterior",
    },
    {
      id: 3,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev9.jpeg",
      alt: "Le'valor Premium Room",
      category: "Rooms",
    },
    {
      id: 4,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev10.jpeg",
      alt: "Le'valor Pool & Recreation",
      category: "Amenities",
    },
    {
      id: 5,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev11.jpeg",
      alt: "Le'valor Restaurant",
      category: "Dining",
    },
    {
      id: 6,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev12.jpeg",
      alt: "Le'valor Conference Hall",
      category: "Business",
    },
    {
      id: 7,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev13.jpeg",
      alt: "Le'valor Wellness Center",
      category: "Amenities",
    },
    {
      id: 8,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev14.jpeg",
      alt: "Le'valor Garden Area",
      category: "Exterior",
    },
    {
      id: 9,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev15.jpeg",
      alt: "Le'valor Suite",
      category: "Rooms",
    },
    {
      id: 10,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev16.jpeg",
      alt: "Le'valor Reception",
      category: "Interior",
    },
    {
      id: 11,
      src: "https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev17.jpeg",
      alt: "Le'valor Facilities",
      category: "Amenities",
    },
  ];

  const categories = [
    "All",
    ...new Set(galleryImages.map((img) => img.category)),
  ];
  const filteredImages =
    filter === "All"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  const openModal = (index) => {
    const globalIndex = galleryImages.findIndex(
      (img) => img.id === filteredImages[index].id
    );
    setSelectedImage(globalIndex);
  };

  const closeModal = () => setSelectedImage(null);

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % galleryImages.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1
      );
    }
  };

  return (
    <section
      id="gallery"
      className="py-24 bg-white dark:bg-gray-950 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-white mb-6">
            Gallery
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Explore the elegance and luxury of our properties through our
            curated photo gallery
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 rounded-full font-semibold transition-all duration-300 ${
                  filter === category
                    ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-105"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence mode="wait">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                onClick={() => openModal(index)}
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-72 object-cover transition-transform duration-700 group-hover:scale-125"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center">
                  <ZoomIn
                    className="text-white mb-3 transform scale-0 group-hover:scale-100 transition-transform duration-300"
                    size={40}
                  />
                  <div className="text-white text-center px-4">
                    <div className="text-lg font-bold mb-1">
                      {image.category}
                    </div>
                    <div className="text-sm opacity-90">{image.alt}</div>
                  </div>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-xs font-bold text-blue-900">
                    {image.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox Modal */}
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
              className="absolute top-6 right-6 text-white hover:text-yellow-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-3 hover:bg-white/20"
            >
              <X size={32} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-6 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-white/20"
            >
              <ChevronLeft size={48} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-6 top-1/2 transform -translate-y-1/2 text-white hover:text-yellow-400 transition-colors z-10 bg-white/10 backdrop-blur-sm rounded-full p-4 hover:bg-white/20"
            >
              <ChevronRight size={48} />
            </button>

            <motion.img
              key={selectedImage}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              src={galleryImages[selectedImage].src}
              alt={galleryImages[selectedImage].alt}
              className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-white text-center bg-black/50 backdrop-blur-sm px-6 py-4 rounded-2xl">
              <div className="text-lg font-bold mb-1">
                {galleryImages[selectedImage].category}
              </div>
              <div className="text-sm opacity-90 mb-2">
                {galleryImages[selectedImage].alt}
              </div>
              <div className="text-xs opacity-75">
                {selectedImage + 1} / {galleryImages.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;
