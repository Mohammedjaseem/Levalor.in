import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Rajesh Kumar",
      location: "Mumbai, India",
      rating: 5,
      text: "An absolutely exceptional experience! The service was impeccable, the rooms were luxurious, and the staff went above and beyond. Can't wait to return to Le'valor!",
      image:
        "https://ui-avatars.com/api/?name=Rajesh+Kumar&background=3b82f6&color=fff&size=200",
    },
    {
      name: "Priya Sharma",
      location: "Bangalore, India",
      rating: 5,
      text: "Le'valor Wayanad is a hidden gem! The resort's ambiance, coupled with breathtaking views, made our anniversary celebration truly magical. Highly recommended!",
      image:
        "https://ui-avatars.com/api/?name=Priya+Sharma&background=ec4899&color=fff&size=200",
    },
    {
      name: "John Williams",
      location: "London, UK",
      rating: 5,
      text: "Outstanding hospitality and world-class amenities. The staff's attention to detail and warm service made us feel like royalty. A true 5-star experience!",
      image:
        "https://ui-avatars.com/api/?name=John+Williams&background=10b981&color=fff&size=200",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 dark:text-white mb-6">
            Guest Testimonials
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Hear what our guests have to say about their Le'valor experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                <Quote className="text-white" size={28} fill="currentColor" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6 mt-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-yellow-500"
                    size={20}
                    fill="currentColor"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-14 h-14 rounded-full shadow-md"
                />
                <div>
                  <h4 className="font-bold text-blue-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
