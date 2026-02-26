import {
  Edit,
  Briefcase,
  UserCog,
  Wrench,
  Cake,
  Droplet,
  Transgender,
  Phone,
  Contact,
  Home,
  Shield,
  Clock,
  Calendar,
  Mail,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import dayjs from "dayjs";
import { useSelector } from "react-redux";
import AdminLayout from "../../components/layout/AdminLayout";
import { adminPath } from "../../routes/routeConfig";

const Profile = () => {
  const user = useSelector((state) => state?.user?.user);
  const workerType = user?.pos_worker_type; // manager, worker, or spare

  // Get user type display information
  const getUserTypeInfo = () => {
    switch (workerType) {
      case "manager":
        return {
          title: "Manager Profile",
          icon: <Shield className="w-5 h-5" />,
          color:
            "bg-purple-300 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
          borderColor: "border-purple-300 dark:border-purple-700",
        };
      case "worker":
        return {
          title: "Technician Profile",
          icon: <Wrench className="w-5 h-5" />,
          color:
            "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
          borderColor: "border-blue-300 dark:border-blue-700",
        };
      case "spare":
        return {
          title: "Spare Unit Profile",
          icon: <UserCog className="w-5 h-5" />,
          color:
            "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
          borderColor: "border-green-300 dark:border-green-700",
        };
      default:
        return {
          title: "User Profile",
          icon: <Briefcase className="w-5 h-5" />,
          color:
            "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
          borderColor: "border-gray-300 dark:border-gray-600",
        };
    }
  };

  const userTypeInfo = getUserTypeInfo();

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                {userTypeInfo?.title}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                View and manage your profile information
              </p>
            </div>
            <Link
              to={adminPath.editProfile}
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg font-medium transition-colors duration-200 shadow-md"
            >
              <Edit className="w-5 h-5" />
              Edit Profile
            </Link>
          </div>

          {/* Profile Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row">
              {/* Left Side - Profile Picture & Basic Info */}
              <div className="w-full md:w-1/3 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-900 p-6 flex flex-col items-center">
                <div className="relative mb-6 group">
                  <div className="w-32 h-32 rounded-full border-4 border-white dark:border-gray-700 shadow-lg overflow-hidden bg-gray-200 dark:bg-gray-600 flex items-center justify-center">
                    {user?.profile_data?.picture ? (
                      <img
                        src={user.profile_data.picture}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-bold text-gray-500 dark:text-gray-300">
                        {user?.profile_data?.name?.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div
                    className={`absolute -bottom-1 -right-1 text-white rounded-full p-2 shadow-md ${userTypeInfo.color
                      .replace("bg-", "bg-")
                      .replace("dark:bg-", "dark:bg-")}`}
                  >
                    {userTypeInfo.icon}
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-800 dark:text-white text-center">
                  {user?.profile_data?.name}
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1 text-center">
                  {user?.designation}
                </p>

                <div className="mt-4 flex flex-col items-center w-full">
                  {/* Worker Type and Department */}
                  <div className="flex flex-col items-center w-full">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${userTypeInfo.color} ${userTypeInfo.borderColor} border`}
                    >
                      {workerType?.toUpperCase()}
                    </span>
                    <p
                      className={`mt-3 px-4 py-2 rounded-lg font-medium text-center w-full ${userTypeInfo.color.replace(
                        "bg-",
                        "bg-opacity-20 "
                      )} ${userTypeInfo.borderColor} border`}
                    >
                      {user?.department}
                    </p>
                  </div>

                  {/* Verification Status */}
                  {workerType === "manager" && (
                    <div className="mt-4 w-full px-4 py-2 rounded-lg text-center border bg-white dark:bg-gray-700 shadow-sm">
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Verification Status
                      </p>
                      <div className="flex items-center justify-center gap-2 mt-1">
                        {user?.is_pos_manager_verified ? (
                          <>
                            <span className="w-2 h-2 rounded-full bg-green-500"></span>
                            <span className="font-medium text-green-600 dark:text-green-400">
                              Verified
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                            <span className="font-medium text-yellow-600 dark:text-yellow-400">
                              Pending Verification
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Stats */}
                <div className="mt-6 w-full grid grid-cols-2 gap-3">
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg shadow-sm text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Member Since
                    </p>
                    <p className="font-medium text-gray-800 dark:text-white">
                      {dayjs(user?.profile_data?.created_at).format("MMM YYYY")}
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-700 p-3 rounded-lg shadow-sm text-center">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Last Updated
                    </p>
                    <p className="font-medium text-gray-800 dark:text-white">
                      {dayjs(user?.profile_data?.updated_at).format("MMM YYYY")}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side - Detailed Information */}
              <div className="w-full md:w-2/3 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Personal Information */}
                  <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <Contact className="text-blue-500 dark:text-blue-400" />
                      Personal Information
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <Cake className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Date of Birth
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {dayjs(user?.profile_data?.dob).format(
                              "DD MMMM, YYYY"
                            )}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <Droplet className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Blood Group
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {user?.profile_data?.blood_group || "N/A"}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <Transgender className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Gender
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {user?.profile_data?.gender}
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Contact Information */}
                  <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <Phone className="text-blue-500 dark:text-blue-400" />
                      Contact Information
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <Phone className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Mobile Number
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {user?.profile_data?.mobile}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <Mail className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Email
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {user?.email || "N/A"}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <AlertCircle className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Emergency Contact
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {user?.profile_data?.emergency_contact}
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Work Information */}
                  <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <Briefcase className="text-blue-500 dark:text-blue-400" />
                      Work Information
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start">
                        <Calendar className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Joined On
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {dayjs(user?.profile_data?.created_at).format(
                              "DD MMMM, YYYY"
                            )}
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start">
                        <Clock className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            Last Updated
                          </p>
                          <p className="text-gray-800 dark:text-white">
                            {dayjs(user?.profile_data?.updated_at).format(
                              "DD MMMM, YYYY"
                            )}
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>

                  {/* Address Section */}
                  <div className="bg-gray-50 dark:bg-gray-700 p-5 rounded-lg shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4 flex items-center gap-2">
                      <Home className="text-blue-500 dark:text-blue-400" />
                      Address
                    </h3>
                    <div className="flex items-start">
                      <Home className="text-gray-500 dark:text-gray-300 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">
                          Residential Address
                        </p>
                        <p className="text-gray-800 dark:text-white whitespace-pre-line">
                          {user?.profile_data?.address || "Not specified"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Profile;
