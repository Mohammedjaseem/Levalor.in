import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Filter,
  Clock,
  Ban,
  CheckCircle2,
  Eye,
  Bed,
  Building,
  Calendar,
  X,
  Sparkles,
  SortAsc,
  SortDesc,
  Droplets,
  Trash2,
  Grid3X3,
  List,
  Users,
  Table,
  Edit3,
  Save,
  XCircle,
} from "lucide-react";
import AdminLayout from "../../components/layout/AdminLayout";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import {
  getAllRoomsUnderOrg,
  updateSingleRoom,
} from "../../services/roomService";
import { adminPath } from "../../routes/routeConfig";

function RoomStatus() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [floorFilter, setFloorFilter] = useState("all");
  const [roomTypeFilter, setRoomTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("floor");
  const [sortOrder, setSortOrder] = useState("asc");
  const [viewMode, setViewMode] = useState("table"); // 'table', 'card', or 'list'
  const [showFilters, setShowFilters] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);
  const [tempStatus, setTempStatus] = useState("");

  const {
    data: rooms,
    setData: setRooms,
    loading,
  } = useRead(getAllRoomsUnderOrg);
  const { updateItem } = useUpdate(updateSingleRoom, setRooms);

  // Enhanced room status configuration with gradients and better dark theme
  const roomStatusConfig = {
    Vacant: {
      label: "Vacant",
      color: "bg-gradient-to-r from-emerald-500 to-emerald-600",
      lightColor: "bg-emerald-50 dark:bg-emerald-900/20",
      textColor: "text-emerald-700 dark:text-emerald-300",
      borderColor: "border-emerald-200 dark:border-emerald-800",
      icon: CheckCircle2,
      darkColor: "dark:bg-emerald-600",
      gradient: "from-emerald-400 to-emerald-500",
      badge:
        "bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-200",
      dot: "bg-emerald-400",
      roomNumberBg: "bg-emerald-500",
    },
    Occupied: {
      label: "Occupied",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      lightColor: "bg-blue-50 dark:bg-blue-900/20",
      textColor: "text-blue-700 dark:text-blue-300",
      borderColor: "border-blue-200 dark:border-blue-800",
      icon: Users,
      darkColor: "dark:bg-blue-600",
      gradient: "from-blue-400 to-blue-500",
      badge: "bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200",
      dot: "bg-blue-400",
      roomNumberBg: "bg-blue-500",
    },
    Reserved: {
      label: "Reserved",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      lightColor: "bg-purple-50 dark:bg-purple-900/20",
      textColor: "text-purple-700 dark:text-purple-300",
      borderColor: "border-purple-200 dark:border-purple-800",
      icon: Calendar,
      darkColor: "dark:bg-purple-600",
      gradient: "from-purple-400 to-purple-500",
      badge:
        "bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200",
      dot: "bg-purple-400",
      roomNumberBg: "bg-purple-500",
    },
    Blocked: {
      label: "Blocked",
      color: "bg-gradient-to-r from-rose-500 to-rose-600",
      lightColor: "bg-rose-50 dark:bg-rose-900/20",
      textColor: "text-rose-700 dark:text-rose-300",
      borderColor: "border-rose-200 dark:border-rose-800",
      icon: Ban,
      darkColor: "dark:bg-rose-600",
      gradient: "from-rose-400 to-rose-500",
      badge: "bg-rose-100 dark:bg-rose-900/40 text-rose-800 dark:text-rose-200",
      dot: "bg-rose-400",
      roomNumberBg: "bg-rose-500",
    },
    "Under Cleaning": {
      label: "Cleaning",
      color: "bg-gradient-to-r from-amber-500 to-amber-600",
      lightColor: "bg-amber-50 dark:bg-amber-900/20",
      textColor: "text-amber-700 dark:text-amber-300",
      borderColor: "border-amber-200 dark:border-amber-800",
      icon: Clock,
      darkColor: "dark:bg-amber-600",
      gradient: "from-amber-400 to-amber-500",
      badge:
        "bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200",
      dot: "bg-amber-400",
      roomNumberBg: "bg-amber-500",
    },
    Billed: {
      label: "Billed",
      color: "bg-gradient-to-r from-indigo-500 to-indigo-600",
      lightColor: "bg-indigo-50 dark:bg-indigo-900/20",
      textColor: "text-indigo-700 dark:text-indigo-300",
      borderColor: "border-indigo-200 dark:border-indigo-800",
      icon: CheckCircle2,
      darkColor: "dark:bg-indigo-600",
      gradient: "from-indigo-400 to-indigo-500",
      badge:
        "bg-indigo-100 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-200",
      dot: "bg-indigo-400",
      roomNumberBg: "bg-indigo-500",
    },
  };

  // Check if any filter is active
  const isFilterActive = useMemo(() => {
    return (
      searchTerm !== "" ||
      statusFilter !== "all" ||
      floorFilter !== "all" ||
      roomTypeFilter !== "all"
    );
  }, [searchTerm, statusFilter, floorFilter, roomTypeFilter]);

  // Filter and process room data with sorting
  const processedRooms = useMemo(() => {
    if (!rooms?.data) return [];

    const filtered = rooms.data
      .filter((room) => {
        const matchesSearch =
          room.room_number?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.room_type_name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
          statusFilter === "all" || room.room_status === statusFilter;
        const matchesFloor =
          floorFilter === "all" ||
          room.floor_number?.toString() === floorFilter;
        const matchesRoomType =
          roomTypeFilter === "all" ||
          room.room_type?.toString() === roomTypeFilter;

        return (
          matchesSearch && matchesStatus && matchesFloor && matchesRoomType
        );
      })
      .sort((a, b) => {
        let comparison = 0;

        switch (sortBy) {
          case "floor":
            comparison = a.floor_number - b.floor_number;
            if (comparison === 0) {
              comparison = a.room_number?.localeCompare(b.room_number);
            }
            break;
          case "room":
            comparison = a.room_number?.localeCompare(b.room_number);
            break;
          case "status":
            comparison = (a.room_status || "Vacant").localeCompare(
              b.room_status || "Vacant"
            );
            if (comparison === 0) {
              comparison = a.room_number?.localeCompare(b.room_number);
            }
            break;
          default:
            comparison = a.floor_number - b.floor_number;
            if (comparison === 0) {
              comparison = a.room_number?.localeCompare(b.room_number);
            }
        }

        return sortOrder === "desc" ? -comparison : comparison;
      });

    return filtered;
  }, [
    rooms,
    searchTerm,
    statusFilter,
    floorFilter,
    roomTypeFilter,
    sortBy,
    sortOrder,
  ]);

  // Group rooms by status for table view
  const roomsByStatus = useMemo(() => {
    const grouped = {};
    Object.keys(roomStatusConfig).forEach((status) => {
      grouped[status] = processedRooms.filter(
        (room) => room.room_status === status
      );
    });
    return grouped;
  }, [processedRooms]);

  // Get unique floors and room types for filters
  const floors = useMemo(() => {
    if (!rooms?.data) return [];
    return [...new Set(rooms.data.map((room) => room.floor_number))].sort(
      (a, b) => a - b
    );
  }, [rooms]);

  const roomTypes = useMemo(() => {
    if (!rooms?.data) return [];
    const types = {};
    rooms.data.forEach((room) => {
      if (room.room_type && room.room_type_name) {
        types[room.room_type] = room.room_type_name;
      }
    });
    return Object.entries(types).map(([id, name]) => ({ id, name }));
  }, [rooms]);

  // Status counts for quick overview - only statuses with count > 0
  const availableStatusCounts = useMemo(() => {
    const counts = {};
    Object.keys(roomStatusConfig).forEach((status) => {
      const count =
        rooms?.data?.filter((room) => room.room_status === status).length || 0;
      if (count > 0) {
        counts[status] = count;
      }
    });
    return counts;
  }, [rooms]);

  const updateRoomStatus = async (roomId, newStatus) => {
    try {
      await updateItem(roomId, { room_status: newStatus });
      setEditingRoom(null);
      setTempStatus("");
    } catch (error) {
      console.error("Error updating room status:", error);
    }
  };

  const startEditing = (room, status) => {
    setEditingRoom(room.id);
    setTempStatus(status);
  };

  const cancelEditing = () => {
    setEditingRoom(null);
    setTempStatus("");
  };

  const saveStatus = (roomId) => {
    if (tempStatus) {
      updateRoomStatus(roomId, tempStatus);
    }
  };

  const toggleCleanStatus = async (roomId, currentStatus) => {
    try {
      await updateItem(roomId, { is_clean: !currentStatus });
    } catch (error) {
      console.error("Error toggling clean status:", error);
    }
  };

  const navigateToRoomDetail = (roomId) => {
    navigate(`${adminPath.roomDetails.replace(":id", roomId)}`);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setFloorFilter("all");
    setRoomTypeFilter("all");
  };

  // Updated Table View Component - Horizontal layout
  const TableView = () => {
    return (
      <div className="space-y-6">
        {/* Available Rooms Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Available Rooms
          </h2>
          <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg">
            {processedRooms.length} rooms
          </div>
        </div>

        {/* Horizontal Status Sections */}
        <div className="space-y-8">
          {Object.entries(roomStatusConfig)
            .filter(([status]) => availableStatusCounts[status] > 0)
            .map(([status, config]) => {
              const StatusIcon = config.icon;
              const roomsInStatus = roomsByStatus[status] || [];

              return (
                <div
                  key={status}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden"
                >
                  {/* Status Header */}
                  <div
                    className={`flex items-center gap-4 p-4 ${config.lightColor} border-b ${config.borderColor}`}
                  >
                    <div className={`p-2 rounded-lg ${config.color}`}>
                      <StatusIcon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className={`text-lg font-bold ${config.textColor}`}>
                        {config.label}
                      </h3>
                    </div>
                    <div className="text-2xl font-black text-gray-900 dark:text-white">
                      {roomsInStatus.length}
                    </div>
                  </div>

                  {/* Horizontal Room Boxes */}
                  <div className="p-4">
                    {roomsInStatus.length === 0 ? (
                      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        <div className="w-8 h-8 mx-auto bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-2">
                          <Bed className="w-4 h-4" />
                        </div>
                        <p className="text-sm">No rooms</p>
                      </div>
                    ) : (
                      <div className="flex flex-wrap gap-3">
                        {roomsInStatus.map((room) => (
                          <HorizontalRoomBox
                            key={room.id}
                            room={room}
                            status={status}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    );
  };

  // Horizontal Room Box Component - Small and compact
  const HorizontalRoomBox = ({ room, status }) => {
    const config = roomStatusConfig[status] || roomStatusConfig.Vacant;
    const isEditing = editingRoom === room.id;

    return (
      <div
        className={`group relative bg-white dark:bg-gray-750 rounded-xl border-2 ${config.borderColor} p-3 shadow-sm hover:shadow-md transition-all duration-200 w-32`}
      >
        {/* Status dot */}
        <div
          className={`absolute -top-1 -left-1 w-3 h-3 rounded-full ${config.dot} ring-2 ring-white dark:ring-gray-800`}
        ></div>

        <div className="space-y-2">
          {/* Highlighted Room Number */}
          <div className="text-center">
            <div
              className={`text-xl font-bold text-white py-1 px-2 rounded-lg ${config.roomNumberBg} mb-1 shadow-md`}
            >
              {room.room_number}
            </div>
            <div className="text-xs text-gray-600 dark:text-gray-400 font-medium truncate">
              {room.room_type_name}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">
              Floor {room.floor_number}
            </div>
          </div>

          {/* Status Editor */}
          {isEditing ? (
            <div className="space-y-2">
              <select
                value={tempStatus}
                onChange={(e) => setTempStatus(e.target.value)}
                className="w-full text-xs p-1 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              >
                {Object.entries(roomStatusConfig).map(
                  ([value, optionConfig]) => (
                    <option
                      key={value}
                      value={value}
                      className={optionConfig.textColor}
                    >
                      {optionConfig.label}
                    </option>
                  )
                )}
              </select>
              <div className="flex gap-1">
                <button
                  onClick={() => saveStatus(room.id)}
                  className="flex-1 flex items-center justify-center p-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs transition-colors"
                >
                  <Save className="w-3 h-3" />
                </button>
                <button
                  onClick={cancelEditing}
                  className="flex-1 flex items-center justify-center p-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-xs transition-colors"
                >
                  <XCircle className="w-3 h-3" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-1">
              <button
                onClick={() => startEditing(room, room.room_status)}
                className="flex-1 flex items-center justify-center p-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded text-xs text-gray-700 dark:text-gray-300 transition-colors"
                title="Change Status"
              >
                <Edit3 className="w-3 h-3" />
              </button>
              <button
                onClick={() => navigateToRoomDetail(room.id)}
                className="flex-1 flex items-center justify-center p-1 bg-blue-100 dark:bg-blue-900/30 hover:bg-blue-200 dark:hover:bg-blue-900/50 rounded text-xs text-blue-700 dark:text-blue-300 transition-colors"
                title="View Details"
              >
                <Eye className="w-3 h-3" />
              </button>
            </div>
          )}

          {/* Clean Status */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleCleanStatus(room.id, room.is_clean);
            }}
            className={`w-full flex items-center justify-center gap-1 p-1 rounded text-xs font-semibold transition-all duration-200 ${
              room.is_clean
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50"
                : "bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-900/50"
            }`}
          >
            {room.is_clean ? (
              <Droplets className="w-3 h-3" />
            ) : (
              <Trash2 className="w-3 h-3" />
            )}
          </button>
        </div>
      </div>
    );
  };

  // Card View Component - Updated with smaller cards
  const RoomCard = ({ room }) => {
    const status = room.room_status || "Vacant";
    const config = roomStatusConfig[status] || roomStatusConfig.Vacant;
    const StatusIcon = config.icon;

    const availableStatusOptions = Object.entries(roomStatusConfig)
      .filter(([value]) => value !== status)
      .map(([value, config]) => ({ value, config }));

    return (
      <div
        className={`group relative bg-white dark:bg-gray-800 rounded-xl border-2 ${config.borderColor} p-4 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-1 overflow-hidden w-48`}
      >
        <div
          className={`absolute top-0 left-0 w-full h-1 ${config.color}`}
        ></div>

        <div className="relative z-10">
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <div
                className={`p-1.5 rounded-lg ${config.lightColor} shadow-sm`}
              >
                <StatusIcon className={`w-4 h-4 ${config.textColor}`} />
              </div>
              <div>
                <h3
                  className={`text-lg font-bold ${config.roomNumberBg} text-white px-2 py-1 rounded-md shadow-sm`}
                >
                  {room.room_number}
                </h3>
                <p className="text-xs text-gray-600 dark:text-gray-400 font-medium mt-1">
                  {room.room_type_name}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div
                className={`w-2 h-2 rounded-full ${config.color} shadow-lg animate-pulse`}
              ></div>
              <span className={`text-sm font-bold ${config.textColor}`}>
                {config.label}
              </span>
            </div>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Floor {room.floor_number}
            </span>
          </div>

          <div className="flex items-center justify-between mb-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCleanStatus(room.id, room.is_clean);
              }}
              className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold transition-all duration-200 ${
                room.is_clean
                  ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/60"
                  : "bg-rose-100 dark:bg-rose-900/40 text-rose-700 dark:text-rose-300 hover:bg-rose-200 dark:hover:bg-rose-900/60"
              }`}
            >
              {room.is_clean ? (
                <Droplets className="w-3 h-3" />
              ) : (
                <Trash2 className="w-3 h-3" />
              )}
              {room.is_clean ? "Clean" : "Dirty"}
            </button>
          </div>

          <div className="flex gap-2">
            <select
              onChange={(e) => updateRoomStatus(room.id, e.target.value)}
              className={`flex-1 text-xs px-2 py-1.5 rounded-lg border transition-all duration-200 cursor-pointer font-semibold ${config.lightColor} ${config.textColor} ${config.borderColor} hover:shadow-md focus:outline-none focus:ring-1 focus:ring-blue-500 appearance-none bg-transparent`}
              defaultValue=""
            >
              <option value="" disabled>
                Change
              </option>
              {availableStatusOptions.map(({ value, config: optionConfig }) => (
                <option
                  key={value}
                  value={value}
                  className={`${optionConfig.lightColor} ${optionConfig.textColor}`}
                >
                  {optionConfig.label}
                </option>
              ))}
            </select>

            <button
              onClick={() => navigateToRoomDetail(room.id)}
              className="p-1.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-all duration-200 hover:scale-105 shadow-sm"
              title="View Details"
            >
              <Eye className="w-3 h-3 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  // List View Component - Fixed version
  const RoomListItem = ({ room }) => {
    const status = room.room_status || "Vacant";
    const config = roomStatusConfig[status] || roomStatusConfig.Vacant;
    const StatusIcon = config.icon;

    const availableStatusOptions = Object.entries(roomStatusConfig)
      .filter(([value]) => value !== status)
      .map(([value, config]) => ({ value, config }));

    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 hover:shadow-lg transition-all duration-200 group">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1">
            <div className={`p-2 rounded-lg ${config.lightColor}`}>
              <StatusIcon className={`w-4 h-4 ${config.textColor}`} />
            </div>
            <div
              className={`text-lg font-bold text-white px-3 py-1 rounded-md ${config.roomNumberBg}`}
            >
              {room.room_number}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span
                  className={`px-2 py-1 rounded-full text-xs font-semibold ${config.badge}`}
                >
                  {config.label}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {room.room_type_name}
                </span>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                <span className="flex items-center gap-1">
                  <Building className="w-4 h-4" />
                  Floor {room.floor_number}
                </span>
                <span
                  className={`flex items-center gap-1 ${
                    room.is_clean
                      ? "text-green-600 dark:text-green-400"
                      : "text-rose-600 dark:text-rose-400"
                  }`}
                >
                  {room.is_clean ? (
                    <Droplets className="w-4 h-4" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}
                  {room.is_clean ? "Clean" : "Dirty"}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <select
              onChange={(e) => updateRoomStatus(room.id, e.target.value)}
              className={`text-sm px-3 py-2 rounded-lg border transition-all duration-200 cursor-pointer font-medium ${config.lightColor} ${config.textColor} ${config.borderColor} hover:shadow-md`}
              defaultValue=""
            >
              <option value="" disabled>
                Change Status
              </option>
              {availableStatusOptions.map(({ value, config: optionConfig }) => (
                <option key={value} value={value}>
                  {optionConfig.label}
                </option>
              ))}
            </select>

            <button
              onClick={() => navigateToRoomDetail(room.id)}
              className="p-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
              title="View Details"
            >
              <Eye className="w-4 h-4 text-gray-600 dark:text-gray-300" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  const StatusFilterButton = ({ status, count, isActive, onClick }) => {
    const config = roomStatusConfig[status];
    const StatusIcon = config.icon;

    return (
      <button
        onClick={onClick}
        className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
          isActive
            ? `${config.borderColor} ${
                config.lightColor
              } shadow-lg scale-105 ring-2 ring-opacity-50 ${config.textColor.replace(
                "text-",
                "ring-"
              )}`
            : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-750 shadow-sm"
        }`}
      >
        <div className={`p-2 rounded-lg ${config.lightColor} shadow-sm`}>
          <StatusIcon className={`w-5 h-5 ${config.textColor}`} />
        </div>
        <div className="text-left flex-1">
          <div className={`text-sm font-bold ${config.textColor}`}>
            {config.label}
          </div>
          <div className="text-xl font-black text-gray-900 dark:text-white">
            {count}
          </div>
        </div>
        {isActive && (
          <div className={`w-2 h-2 rounded-full ${config.color}`}></div>
        )}
      </button>
    );
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center min-h-96">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 dark:border-blue-400 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
              Loading rooms...
            </p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6 p-1">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Room Status Dashboard
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Manage and monitor all room statuses in real-time
                </p>
              </div>
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center gap-3">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-1 border border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === "table"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
                title="Table View"
              >
                <Table className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("card")}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === "card"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
                title="Card View"
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-lg transition-all duration-200 ${
                  viewMode === "list"
                    ? "bg-blue-500 text-white shadow-md"
                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                }`}
                title="List View"
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Status Overview - Only show statuses with count > 0 */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {Object.entries(availableStatusCounts).map(([status, count]) => (
            <StatusFilterButton
              key={status}
              status={status}
              count={count}
              isActive={statusFilter === status}
              onClick={() =>
                setStatusFilter(statusFilter === status ? "all" : status)
              }
            />
          ))}
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full flex items-center justify-center gap-2 p-4 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-medium"
          >
            <Filter className="w-5 h-5" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        {/* Filters and Search Section */}
        <div
          className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-200 dark:border-gray-700 transition-all duration-300 ${
            showFilters ? "block" : "hidden lg:block"
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search rooms..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 transition-all duration-200"
              />
            </div>

            {/* Floor Filter */}
            <div className="relative">
              <Building className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={floorFilter}
                onChange={(e) => setFloorFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none transition-all duration-200"
              >
                <option value="all">All Floors</option>
                {floors.map((floor) => (
                  <option key={floor} value={floor.toString()}>
                    Floor {floor}
                  </option>
                ))}
              </select>
            </div>

            {/* Room Type Filter */}
            <div className="relative">
              <Bed className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={roomTypeFilter}
                onChange={(e) => setRoomTypeFilter(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none transition-all duration-200"
              >
                <option value="all">All Room Types</option>
                {roomTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Options */}
            <div className="relative">
              <SortAsc className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white appearance-none transition-all duration-200"
              >
                <option value="floor">Sort by Floor</option>
                <option value="room">Sort by Room</option>
                <option value="status">Sort by Status</option>
              </select>
            </div>

            {/* Sort Order & Clear Filters */}
            <div className="flex gap-3">
              <button
                onClick={() =>
                  setSortOrder(sortOrder === "asc" ? "desc" : "asc")
                }
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 font-medium hover:shadow-md"
              >
                {sortOrder === "asc" ? (
                  <SortAsc className="w-4 h-4" />
                ) : (
                  <SortDesc className="w-4 h-4" />
                )}
                {sortOrder === "asc" ? "Asc" : "Desc"}
              </button>

              {isFilterActive && (
                <button
                  onClick={clearAllFilters}
                  className="flex items-center gap-2 px-4 py-3 bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  <X className="w-4 h-4" />
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Room Display Section */}
        <div>
          {processedRooms.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-600">
              <div className="w-20 h-20 mx-auto bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
                <Search className="w-10 h-10 text-gray-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                No rooms found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                {isFilterActive
                  ? "Try adjusting your search or filters to find more rooms."
                  : "No rooms available in the system."}
              </p>
              {isFilterActive && (
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  Clear all filters
                </button>
              )}
            </div>
          ) : viewMode === "table" ? (
            <TableView />
          ) : viewMode === "card" ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Available Rooms
                </h2>
                <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg">
                  {processedRooms.length} rooms
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                {processedRooms.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                  Available Rooms
                </h2>
                <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-lg">
                  {processedRooms.length} rooms
                </div>
              </div>
              <div className="space-y-3">
                {processedRooms.map((room) => (
                  <RoomListItem key={room.id} room={room} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}

export default RoomStatus;
