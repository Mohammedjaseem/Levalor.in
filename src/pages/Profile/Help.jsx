import React, { useState } from "react";
import {
  Phone,
  Mail,
  HelpCircle,
  MessageSquare,
  MessageCircle,
  AlertCircle,
  LifeBuoy,
  Headphones,
  Mailbox,
  Clock,
} from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout";
import { adminPath } from "../../routes/routeConfig";
import { Link } from "react-router-dom";

const Help = () => {
  const [ticket, setTicket] = useState({ name: "", message: "" });

  const handleTicketSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello, my name is ${ticket.name}. I need support regarding: ${ticket.message}`;
    const whatsappURL = `https://wa.me/7594886260?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
    setTicket({ name: "", message: "" });
  };

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                Le'valor PMS Support
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Streamline your service needs with our comprehensive support
                platform
              </p>
            </div>
            <Link
              to={adminPath.home}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg font-medium transition-colors duration-200 shadow-md"
            >
              Back to Home
            </Link>
          </div>

          {/* Main Content */}
          <div className="space-y-6">
            {/* FAQ Section */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-5 flex items-center gap-3">
                <HelpCircle className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                Frequently Asked Questions
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  {
                    question: "What is Le'valor PMS?",
                    answer:
                      "A comprehensive platform designed to simplify and streamline your online service management.",
                    icon: <LifeBuoy className="w-5 h-5 text-purple-500" />,
                  },
                  {
                    question: "How to reset password?",
                    answer:
                      "Logout first, then go to the login page and click 'Forgot Password'. You will receive an OTP via email. Once verified, you can reset your password and log in again.",
                    icon: <AlertCircle className="w-5 h-5 text-yellow-500" />,
                  },
                  {
                    question: "Support Availability",
                    answer:
                      "Our support team is available Monday to Saturday, 9 AM to 6 PM. Emergency support is available 24/7 for critical issues.",
                    icon: <Clock className="w-5 h-5 text-green-500" />,
                  },
                  {
                    question: "System Requirements",
                    answer:
                      "Le'valor PMS works best on Chrome, Firefox, or Edge browsers. Mobile app is available for Android and iOS devices.",
                    icon: <Headphones className="w-5 h-5 text-red-500" />,
                  },
                ].map((faq, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600"
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">{faq.icon}</div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2 text-gray-800 dark:text-white">
                          {faq.question}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact & Support Section */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Contact Information */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-5 flex items-center gap-3">
                    <Phone className="w-6 h-6 text-green-500 dark:text-green-400" />
                    Contact Support
                  </h2>
                  <div className="space-y-4">
                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                      <h3 className="font-medium text-gray-800 dark:text-white mb-2">
                        Technical Support Team
                      </h3>
                      {[
                        { name: "Suhad", phone: "+917594886260" },
                        { name: "Jaseem", phone: "+918086500023" },
                      ].map((contact, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between py-2"
                        >
                          <span className="text-gray-600 dark:text-gray-300">
                            {contact.name}
                          </span>
                          <a
                            href={`https://wa.me/${contact.phone}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-md hover:bg-green-200 dark:hover:bg-green-800 transition-colors"
                          >
                            <MessageCircle className="w-4 h-4" />
                            WhatsApp
                          </a>
                        </div>
                      ))}
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                      <h3 className="font-medium text-gray-800 dark:text-white mb-2">
                        Email Support
                      </h3>
                      <div className="flex items-center gap-3">
                        <Mail className="w-5 h-5 text-red-500" />
                        <a
                          href="mailto:connect@edentu.com"
                          className="text-blue-600 dark:text-blue-400 hover:underline"
                        >
                          connect@edentu.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Support Ticket via WhatsApp */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-5 flex items-center gap-3">
                    <MessageSquare className="w-6 h-6 text-purple-500 dark:text-purple-400" />
                    Submit Support Ticket
                  </h2>
                  <form onSubmit={handleTicketSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        placeholder="Enter your name"
                        value={ticket.name}
                        onChange={(e) =>
                          setTicket({ ...ticket, name: e.target.value })
                        }
                        className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                      >
                        Describe Your Issue
                      </label>
                      <textarea
                        id="message"
                        placeholder="Please describe your issue in detail..."
                        value={ticket.message}
                        onChange={(e) =>
                          setTicket({ ...ticket, message: e.target.value })
                        }
                        className="w-full p-3 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        rows="4"
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-medium rounded-lg shadow-md transition-all"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Send via WhatsApp
                    </button>
                    <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
                      By submitting, you'll be redirected to WhatsApp to
                      complete your request
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Help;
