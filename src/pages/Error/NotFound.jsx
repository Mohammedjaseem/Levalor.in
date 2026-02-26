import { Link } from "react-router-dom";
import notFoundImage from "../../assets/images/404.png"; // Make sure to have this image in your project
import { adminPath } from "../../routes/routeConfig";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-100 p-4">
      <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-1/2 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-8">
          <img
            src={notFoundImage}
            alt="404 Illustration"
            className="w-full h-auto max-h-64 object-contain animate-float"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-1/2 p-10 flex flex-col justify-center">
          <h1 className="text-6xl font-bold text-indigo-600 mb-4">404</h1>
          <h2 className="text-3xl font-semibold text-gray-800 mb-3">
            Lost in Space?
          </h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you're looking for has been lost in the digital
            universe. Don't worry, our astronaut will help you get back home.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to={adminPath.home}
              className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors text-center shadow-lg hover:shadow-indigo-200"
            >
              Return to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="px-6 py-3 border border-indigo-600 text-indigo-600 font-medium rounded-lg hover:bg-indigo-50 transition-colors shadow-lg hover:shadow-indigo-200"
            >
              Go Back
            </button>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              Need help?{" "}
              <a
                href={adminPath.home}
                className="text-indigo-600 hover:underline"
              >
                Contact our support team
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Floating elements for decoration */}
      <div className="absolute top-10 left-10 w-16 h-16 rounded-full bg-purple-200 opacity-20 animate-float-delay"></div>
      <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full bg-indigo-200 opacity-20 animate-float-delay-2"></div>
      <div className="absolute top-1/3 right-1/4 w-12 h-12 rounded-full bg-pink-200 opacity-20 animate-float"></div>
    </div>
  );
};

export default NotFound;
