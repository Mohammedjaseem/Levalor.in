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
import { userPath } from "../../routes/routeConfig";

const Footer = () => {
  const footerSections = [
    {
      title: "Our Properties",
      links: [
        { name: "Le'valor Wayanad", href: userPath.propertyWayanad },
        { name: "Le'valor Edappal", href: userPath.propertyEdappal },
        {
          name: "Le'valor Thrissur",
          href: userPath.propertyThrissur,
          badge: "Soon",
        },
        { name: "View All", href: userPath.booking },
      ],
    },
    {
      title: "Quick Links",
      links: [
        { name: "Book Now", href: userPath.booking },
        { name: "About Us", href: "/#about" },
        { name: "Amenities", href: "/#amenities" },
        { name: "Gallery", href: "/#gallery" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/#contact" },
        { name: "FAQs", href: "/faqs" },
        { name: "Privacy Policy", href: "/privacy" },
        { name: "Terms of Service", href: "/terms" },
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
      text: "Wayanad • Edappal • Thrissur",
      href: "/#properties",
    },
  ];

  const socialLinks = [
    {
      Icon: FaFacebook,
      href: "#",
      label: "Facebook",
      color: "hover:text-blue-500",
    },
    {
      Icon: FaInstagram,
      href: "#",
      label: "Instagram",
      color: "hover:text-pink-500",
    },
    {
      Icon: FaTwitter,
      href: "#",
      label: "Twitter",
      color: "hover:text-sky-400",
    },
    {
      Icon: FaLinkedin,
      href: "#",
      label: "LinkedIn",
      color: "hover:text-blue-600",
    },
    {
      Icon: FaYoutube,
      href: "#",
      label: "YouTube",
      color: "hover:text-red-500",
    },
  ];

  return (
    <footer className="w-full bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-yellow-500 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link to="/" className="flex items-center mb-5">
              <img src={logoImage} alt="Le'valor" className="h-12 mr-3" />
            </Link>
            <p className="text-blue-100 mb-6 text-sm leading-relaxed">
              Experience unparalleled luxury at Le'valor Hotels & Resorts by
              Crezenta — exceptional service meets breathtaking destinations
              across Kerala.
            </p>
            <div className="space-y-3">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center gap-3 text-blue-200 hover:text-yellow-400 transition-colors group"
                >
                  <div className="text-yellow-400 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <span className="text-sm">{item.text}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="font-bold text-yellow-400 text-lg mb-5 relative inline-block">
                {section.title}
                <div className="absolute -bottom-2 left-0 w-12 h-0.5 bg-yellow-400" />
              </h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-blue-100 hover:text-yellow-400 transition-all text-sm flex items-center gap-2 group"
                    >
                      <span className="text-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                      </span>
                      {link.name}
                      {link.badge && (
                        <span className="text-[10px] bg-amber-500 text-white px-1.5 py-0.5 rounded-full font-bold">
                          {link.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 sm:p-8 mb-10 border border-white/10"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold text-yellow-400 mb-2">
                Stay Updated
              </h3>
              <p className="text-blue-100 text-sm">
                Subscribe for exclusive offers and updates
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-5 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-blue-300 focus:ring-2 focus:ring-yellow-400 w-full sm:w-64"
              />
              <button className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 text-blue-900 rounded-xl font-bold shadow-lg whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="text-sm text-blue-200">Follow:</span>
              <div className="flex gap-2">
                {socialLinks.map(({ Icon, href, label, color }, index) => (
                  <motion.a
                    key={index}
                    href={href}
                    whileHover={{ scale: 1.15 }}
                    className={`w-9 h-9 rounded-full bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/20 flex items-center justify-center text-white ${color} transition-all`}
                    aria-label={label}
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="flex items-center text-blue-200 text-sm">
              <AiOutlineCopyright className="mr-1" />
              <span>
                {new Date().getFullYear()} Le'valor Hotels & Resorts. All rights
                reserved.
              </span>
            </div>
          </div>

          <div className="text-center mt-6 pt-6 border-t border-white/10">
            <p className="text-blue-200 text-sm">
              Designed with{" "}
              <span className="text-red-500 animate-pulse">❤</span> by{" "}
              <a
                href="https://www.bizforz.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 hover:text-yellow-300 font-bold"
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
