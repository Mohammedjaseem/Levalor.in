// ContactSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl" />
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
            Contact Us
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Ready to experience luxury hospitality? Get in touch with us for
            reservations and inquiries.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mb-8 border border-gray-100 dark:border-gray-800">
              <h3 className="text-3xl font-bold text-blue-900 dark:text-white mb-6">
                Get in Touch
              </h3>

              <div className="space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Phone className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 dark:text-white text-lg mb-1">
                      Booking Hotline
                    </h4>
                    <a
                      href="tel:+918089090969"
                      className="text-yellow-600 hover:text-yellow-700 dark:text-yellow-400 text-xl font-bold transition-colors"
                    >
                      +91 8089 0909 69
                    </a>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      24/7 Available
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Mail className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 dark:text-white text-lg mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:info@levalor.com"
                      className="text-gray-600 hover:text-blue-600 dark:text-gray-300 dark:hover:text-yellow-400 transition-colors text-lg"
                    >
                      info@levalor.com
                    </a>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-green-400 to-green-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Clock className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900 dark:text-white text-lg mb-1">
                      Available 24/7
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300 text-lg">
                      Round-the-clock assistance
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      All days of the week
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Properties Contact */}
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
              <h3 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">
                Our Locations
              </h3>

              <div className="space-y-4">
                {[
                  {
                    name: "Le'valor Resorts - Wayanad",
                    location: "Wayanad, Kerala",
                    color: "from-green-400 to-green-600",
                  },
                  {
                    name: "Le'valor Hotels - Edappal",
                    location: "Prime Edappal Location, Kerala",
                    color: "from-blue-400 to-blue-600",
                  },
                  {
                    name: "Le'valor Hotels - Thrissur",
                    location: "Thrissur, Kerala",
                    color: "from-purple-400 to-purple-600",
                  },
                ].map((property, index) => (
                  <div
                    key={index}
                    className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl hover:shadow-md transition-all duration-300 group"
                  >
                    <div
                      className={`flex-shrink-0 w-10 h-10 bg-gradient-to-br ${property.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                    >
                      <MapPin className="text-white" size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 dark:text-white text-sm">
                        {property.name}
                      </h4>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {property.location}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <div className="bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 rounded-3xl p-12 text-white shadow-2xl relative overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-400 rounded-full filter blur-3xl" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full filter blur-3xl" />
              </div>

              <div className="relative z-10">
                <h3 className="text-4xl font-bold mb-4">Ready to Book?</h3>
                <p className="text-blue-100 mb-8 text-lg leading-relaxed">
                  Experience the finest in hospitality. Call us now for instant
                  reservations and special offers across all our properties.
                </p>

                <a href="tel:+918089090969">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full inline-flex items-center justify-center bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-blue-900 font-bold py-5 px-8 rounded-2xl text-xl transition-all duration-300 shadow-2xl mb-6"
                  >
                    <Phone className="mr-3" size={28} />
                    Call Now: +91 8089 0909 69
                  </motion.button>
                </a>

                {/* Social Media */}
                <div className="text-center pt-6 border-t border-blue-700">
                  <p className="text-blue-200 mb-4 text-sm">
                    Follow us for updates and special offers
                  </p>
                  <div className="flex justify-center space-x-4">
                    {[
                      {
                        name: "Facebook",
                        color: "bg-blue-600 hover:bg-blue-700",
                        icon: "f",
                      },
                      {
                        name: "Instagram",
                        color: "bg-pink-600 hover:bg-pink-700",
                        icon: "📷",
                      },
                      {
                        name: "Twitter",
                        color: "bg-sky-500 hover:bg-sky-600",
                        icon: "🐦",
                      },
                    ].map((social, index) => (
                      <motion.div
                        key={index}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className={`w-12 h-12 ${social.color} rounded-full flex items-center justify-center text-white transition-colors cursor-pointer shadow-lg`}
                      >
                        <span className="text-xl">{social.icon}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="mt-8 bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 border border-gray-100 dark:border-gray-800">
              <h3 className="text-2xl font-bold text-blue-900 dark:text-white mb-6">
                Quick Inquiry
              </h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                />
                <textarea
                  placeholder="Your Message"
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                ></textarea>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center shadow-lg"
                >
                  <Send className="mr-2" size={20} />
                  Send Message
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
