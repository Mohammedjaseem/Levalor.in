import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Star, TrendingUp } from "lucide-react";

const AboutSection = () => {
  const stats = [
    {
      icon: Award,
      number: "3",
      label: "Premium Properties",
      color: "from-yellow-400 to-yellow-600",
    },
    {
      icon: Users,
      number: "200+",
      label: "Parking Spaces",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: Star,
      number: "24/7",
      label: "Concierge Service",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: TrendingUp,
      number: "100%",
      label: "Satisfaction Rate",
      color: "from-green-400 to-green-600",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-900 to-blue-700 dark:from-yellow-400 dark:to-yellow-600 bg-clip-text text-transparent mb-6">
            About Le'valor
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 mx-auto mb-8 rounded-full" />
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Redefining luxury hospitality in Kerala with unparalleled service
            and world-class amenities
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl md:text-4xl font-bold text-blue-900 dark:text-white mb-6">
              Premium Hospitality Experience
            </h3>
            <div className="space-y-6">
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                <span className="font-semibold text-blue-900 dark:text-yellow-400">
                  Le'valor Hotels & Resorts by Crezenta
                </span>{" "}
                represents the pinnacle of luxury hospitality in Kerala. With
                three strategically located properties, we offer discerning
                travelers an unmatched blend of contemporary comfort and
                traditional elegance.
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                From the serene hills of Wayanad to the bustling heart of
                Thrissur, each Le'valor property is meticulously designed to
                provide exceptional service, world-class amenities, and
                memorable experiences that exceed expectations.
              </p>
              <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                Our commitment to excellence is reflected in every detail, from
                our elegantly appointed rooms to our attentive staff, ensuring
                that every moment of your stay is extraordinary.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              {stats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    viewport={{ once: true }}
                    className="text-center group"
                  >
                    <div
                      className={`mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-blue-900 dark:text-white mb-1">
                      {stat.number}
                    </div>
                    <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 font-medium">
                      {stat.label}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
              <img
                src="https://connectv2s3.s3.ap-south-1.amazonaws.com/le%27valor+web/Lev2.jpeg"
                alt="Luxury Hotel Interior"
                className="rounded-3xl w-full h-[500px] object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute -bottom-6 -right-6 bg-gradient-to-br from-yellow-500 to-yellow-600 text-white p-8 rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-300"
            >
              <div className="text-3xl font-bold mb-1">Premium</div>
              <div className="text-sm font-semibold opacity-90">
                Hospitality
              </div>
              <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <Star
                  className="text-yellow-700"
                  size={20}
                  fill="currentColor"
                />
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-500/20 rounded-full filter blur-2xl" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-yellow-500/20 rounded-full filter blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
