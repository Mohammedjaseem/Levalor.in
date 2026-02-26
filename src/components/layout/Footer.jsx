import { motion } from "framer-motion";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";
import { AiOutlineCopyright } from "react-icons/ai";
import { MdEmail, MdPhone, MdLocationOn } from "react-icons/md";
import logoImage from "../../assets/images/logo.png";
import { Link } from "react-router-dom";

const Footer = () => {
  const footerSections = [
    {
      title: "Explore",
      links: [
        { name: "Our Hotels", href: "/hotels" },
        { name: "Destinations", href: "/destinations" },
        { name: "Special Offers", href: "/offers" },
        { name: "About Us", href: "/about" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "FAQs", href: "/faqs" },
        { name: "Booking Help", href: "/help" },
        { name: "Cancellation Policy", href: "/cancellation" },
      ],
    },
    {
      title: "Company",
      links: [
        { name: "Careers", href: "/careers" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
        { name: "Sitemap", href: "/sitemap" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: <MdPhone className="h-5 w-5" />,
      text: "+91 8089 0909 69",
      href: "tel:+918089090969",
    },
    {
      icon: <MdEmail className="h-5 w-5" />,
      text: "info@levalor.com",
      href: "mailto:info@levalor.com",
    },
    {
      icon: <MdLocationOn className="h-5 w-5" />,
      text: "Wayanad | Edappal | Thrissur",
      href: "#properties",
    },
  ];

  const socialLinks = [
    {
      Icon: FaFacebook,
      href: "#",
      label: "Facebook",
      color: "hover:text-blue-600",
    },
    {
      Icon: FaInstagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-600",
    },
    {
      Icon: FaTwitter,
      href: "#",
      label: "Twitter",
      color: "hover:text-sky-500",
    },
    {
      Icon: FaLinkedin,
      href: "#",
      label: "LinkedIn",
      color: "hover:text-blue-700",
    },
    {
      Icon: FaYoutube,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-600",
    },
  ];

  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link to="/" className="flex items-center mb-6">
              <img
                src={logoImage}
                alt="Le'valor Hotels & Resorts"
                className="h-12 mr-3"
              />
            </Link>

            <p className="text-blue-100 mb-6 text-sm leading-relaxed">
              Experience unparalleled luxury at Le'valor Hotels & Resorts. Where
              exceptional service meets breathtaking destinations across Kerala.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-3 text-blue-200 hover:text-yellow-400 transition-colors duration-300 group"
                >
                  <div className="text-yellow-400 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <span className="text-sm">{item.text}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <h4 className="font-bold text-yellow-400 text-lg mb-6 relative inline-block">
                {section.title}
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-yellow-400"></div>
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-blue-100 hover:text-yellow-400 transition-all duration-300 text-sm flex items-center group"
                    >
                      <span className="mr-2 text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        →
                      </span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 mb-12 border border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold text-yellow-400 mb-2">
                Stay Updated
              </h3>
              <p className="text-blue-100 text-sm">
                Subscribe to our newsletter for exclusive offers and updates
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-300 focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300 w-full sm:w-64"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-blue-900 rounded-xl font-bold transition-all duration-300 shadow-lg whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Social Links & Copyright */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Social Links */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-blue-200 mr-3">Follow us:</span>
              <div className="flex gap-3">
                {socialLinks.map(({ Icon, href, label, color }, index) => (
                  <motion.a
                    key={index}
                    href={href}
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 flex items-center justify-center text-white ${color} transition-all duration-300`}
                    aria-label={label}
                  >
                    <Icon className="h-5 w-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Copyright */}
            <div className="flex flex-col md:flex-row items-center gap-4 text-sm">
              <div className="flex items-center text-blue-200">
                <AiOutlineCopyright className="mr-1" />
                <span>
                  {new Date().getFullYear()} Le'valor Hotels & Resorts. All
                  rights reserved.
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Link
                  to="/privacy"
                  className="text-blue-200 hover:text-yellow-400 transition-colors"
                >
                  Privacy
                </Link>
                <span className="text-blue-400">•</span>
                <Link
                  to="/terms"
                  className="text-blue-200 hover:text-yellow-400 transition-colors"
                >
                  Terms
                </Link>
                <span className="text-blue-400">•</span>
                <Link
                  to="/cookies"
                  className="text-blue-200 hover:text-yellow-400 transition-colors"
                >
                  Cookies
                </Link>
              </div>
            </div>
          </div>

          {/* Designer Credit */}
          <div className="text-center mt-6 pt-6 border-t border-white/10">
            <p className="text-blue-200 text-sm">
              Designed & Developed with{" "}
              <span className="text-red-500 animate-pulse">❤</span> by{" "}
              <a
                href="https://www.bizforz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 font-bold transition-colors"
              >
                Bizforz
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
