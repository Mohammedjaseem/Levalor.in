import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Edit,
  CheckCircle2,
  Clock,
  Ban,
  Home,
  Building2,
  Hash,
  Layers,
  MessageSquare,
  User,
  Calendar,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { Spin } from "antd";
import AdminLayout from "../../components/layout/AdminLayout";
import { getSingleRoom } from "../../services/roomService";
import { adminPath } from "../../routes/routeConfig";

function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const roomStatusConfig = {
    Vacant: {
      icon: CheckCircle2,
      color: "emerald",
      gradient: "from-emerald-500 to-green-500",
      bgLight: "bg-emerald-50",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200",
    },
    Occupied: {
      icon: Home,
      color: "blue",
      gradient: "from-blue-500 to-indigo-500",
      bgLight: "bg-blue-50",
      textColor: "text-blue-700",
      borderColor: "border-blue-200",
    },
    "Under Cleaning": {
      icon: Clock,
      color: "amber",
      gradient: "from-amber-500 to-orange-500",
      bgLight: "bg-amber-50",
      textColor: "text-amber-700",
      borderColor: "border-amber-200",
    },
    Blocked: {
      icon: Ban,
      color: "rose",
      gradient: "from-rose-500 to-red-500",
      bgLight: "bg-rose-50",
      textColor: "text-rose-700",
      borderColor: "border-rose-200",
    },
  };

  useEffect(() => {
    fetchRoomDetails();
  }, [id]);

  const fetchRoomDetails = async () => {
    try {
      setLoading(true);
      const response = await getSingleRoom(id);
      setRoom(response.data.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching room details:", err);
      setError("Failed to load room details. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusConfig = (status) => {
    return roomStatusConfig[status] || roomStatusConfig["Vacant"];
  };

  const handleBack = () => {
    navigate(adminPath.rooms);
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center">
            <Spin size="large" />
            <p className="mt-4 text-gray-600 dark:text-gray-400">
              Loading room details...
            </p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (error || !room) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="text-center max-w-md">
            <div className="w-20 h-20 mx-auto bg-red-50 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              Error Loading Room
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {error || "Room not found"}
            </p>
            <button
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Rooms
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  const statusConfig = getStatusConfig(room.room_status);
  const StatusIcon = statusConfig.icon;

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Hero Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-6">
            {/* Gradient Header */}
            <div
              className={`bg-gradient-to-r ${statusConfig.gradient} p-8 text-white relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 opacity-10">
                <Building2 className="w-64 h-64" />
              </div>
              <div className="relative z-10">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white/80 text-sm font-medium mb-2 uppercase tracking-wider">
                      Room Details
                    </p>
                    <h1 className="text-5xl font-bold mb-4">
                      Room {room.room_number}
                    </h1>
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <StatusIcon className="w-5 h-5" />
                        <span className="font-semibold">
                          {room.room_status || "Vacant"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <Building2 className="w-5 h-5" />
                        <span className="font-semibold">
                          {room.room_type_name}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm p-4 rounded-2xl">
                    <Hash className="w-12 h-12" />
                  </div>
                </div>
              </div>
            </div>

            {/* Status Badges */}
            <div className="bg-gradient-to-r from-gray-50 to-white dark:from-gray-700 dark:to-gray-800 px-8 py-5 border-b border-gray-200 dark:border-gray-700">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      room.is_active ? "bg-green-500" : "bg-red-500"
                    } animate-pulse`}
                  ></div>
                  <span
                    className={`text-sm font-semibold ${
                      room.is_active
                        ? "text-green-700 dark:text-green-400"
                        : "text-red-700 dark:text-red-400"
                    }`}
                  >
                    {room.is_active ? "Active" : "Inactive"}
                  </span>
                </div>
                <span className="text-gray-400">•</span>
                <div className="flex items-center gap-2">
                  <Sparkles
                    className={`w-4 h-4 ${
                      room.is_clean ? "text-green-600" : "text-yellow-600"
                    }`}
                  />
                  <span
                    className={`text-sm font-semibold ${
                      room.is_clean
                        ? "text-green-700 dark:text-green-400"
                        : "text-yellow-700 dark:text-yellow-400"
                    }`}
                  >
                    {room.is_clean ? "Clean" : "Needs Cleaning"}
                  </span>
                </div>
                <span className="text-gray-400">•</span>
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Floor {room.floor_number}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Room Number Card */}
                <div className="group bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-xl border-2 border-blue-100 dark:border-blue-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-blue-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Hash className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                        Room Number
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        {room.room_number}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Room Type Card */}
                <div className="group bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border-2 border-purple-100 dark:border-purple-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-purple-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                        Room Type
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        {room.room_type_name}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floor Number Card */}
                <div className="group bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 p-6 rounded-xl border-2 border-amber-100 dark:border-amber-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-amber-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Layers className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                        Floor Number
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        {room.floor_number}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Organization ID Card */}
                <div className="group bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border-2 border-green-100 dark:border-green-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-green-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-green-600 dark:text-green-400 uppercase tracking-wider">
                        Organization ID
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        {room.org}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Added By Card */}
                <div className="group bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 p-6 rounded-xl border-2 border-cyan-100 dark:border-cyan-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-cyan-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-cyan-600 dark:text-cyan-400 uppercase tracking-wider">
                        Added By
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        User #{room.added_by}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Updated By Card */}
                <div className="group bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 p-6 rounded-xl border-2 border-violet-100 dark:border-violet-800 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 bg-violet-500 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300">
                      <Calendar className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-violet-600 dark:text-violet-400 uppercase tracking-wider">
                        Updated By
                      </p>
                      <p className="text-2xl font-bold text-gray-800 dark:text-white">
                        User #{room.updated_by}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Remarks Section */}
              {room.remarks && (
                <div className="mt-8 bg-gradient-to-br from-gray-50 to-slate-50 dark:from-gray-700 dark:to-slate-800 p-6 rounded-xl border-2 border-gray-200 dark:border-gray-600">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-gray-600 rounded-lg">
                      <MessageSquare className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                        Remarks
                      </h3>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                        {room.remarks}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Status Legend */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-4">
              Room Status Legend
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Object.entries(roomStatusConfig).map(([status, config]) => {
                const Icon = config.icon;
                return (
                  <div
                    key={status}
                    className={`flex items-center gap-3 p-4 rounded-lg ${config.bgLight} border-2 ${config.borderColor}`}
                  >
                    <div
                      className={`p-2 bg-gradient-to-r ${config.gradient} rounded-lg shadow-sm`}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className={`font-bold ${config.textColor}`}>
                        {status}
                      </p>
                      <p className="text-xs text-gray-500">Room status</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default RoomDetails;
