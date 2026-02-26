import { useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Spin } from "antd";
import {
  Plus,
  Edit,
  AlertCircle,
  Eye,
  CheckCircle2,
  Clock,
  Ban,
  Home,
  Calendar,
  Receipt,
  Filter,
  X,
  Building,
  Sparkles,
  Search,
  ChevronDown,
  TrendingUp,
  LayoutGrid,
} from "lucide-react";
import useCreate from "../../hooks/useCreate";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  addRoom,
  getAllRoomsUnderOrg,
  updateSingleRoom,
} from "../../services/roomService";
import { getAllRoomTypesUnderOrg } from "../../services/roomService";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";
import { adminPath } from "../../routes/routeConfig";

function RoomManage() {
  const navigate = useNavigate();
  const [editData, setEditData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [filters, setFilters] = useState({
    status: null,
    floor: null,
    cleanStatus: null,
    activeStatus: null,
  });
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  const roomStatusOptions = [
    {
      value: "Vacant",
      label: "Vacant",
      color: "bg-emerald-500",
      lightColor: "bg-emerald-50",
      textColor: "text-emerald-700",
      borderColor: "border-emerald-200",
      ringColor: "ring-emerald-400",
      icon: CheckCircle2,
    },
    {
      value: "Occupied",
      label: "Occupied",
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      textColor: "text-blue-700",
      borderColor: "border-blue-200",
      ringColor: "ring-blue-400",
      icon: Home,
    },
    {
      value: "Under Cleaning",
      label: "Under Cleaning",
      color: "bg-amber-500",
      lightColor: "bg-amber-50",
      textColor: "text-amber-700",
      borderColor: "border-amber-200",
      ringColor: "ring-amber-400",
      icon: Clock,
    },
    {
      value: "Blocked",
      label: "Blocked",
      color: "bg-rose-500",
      lightColor: "bg-rose-50",
      textColor: "text-rose-700",
      borderColor: "border-rose-200",
      ringColor: "ring-rose-400",
      icon: Ban,
    },
    {
      value: "Reserved",
      label: "Reserved",
      color: "bg-purple-500",
      lightColor: "bg-purple-50",
      textColor: "text-purple-700",
      borderColor: "border-purple-200",
      ringColor: "ring-purple-400",
      icon: Calendar,
    },
    {
      value: "Billed",
      label: "Billed",
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50",
      textColor: "text-indigo-700",
      borderColor: "border-indigo-200",
      ringColor: "ring-indigo-400",
      icon: Receipt,
    },
  ];

  const [formData, setFormData] = useState({
    org: "15",
    room_type: "",
    room_number: "",
    floor_number: 1,
    remarks: "",
    is_clean: true,
    is_active: true,
    room_status: "Vacant",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchRooms = useCallback(() => {
    return getAllRoomsUnderOrg({ all: true });
  }, []);

  const fetchRoomTypes = useCallback(() => {
    return getAllRoomTypesUnderOrg({ all: true });
  }, []);

  const { data: rooms, setData: setRooms, loading } = useRead(fetchRooms);
  const { data: roomTypes } = useRead(fetchRoomTypes);
  const { updateItem } = useUpdate(updateSingleRoom, setRooms);
  const { createItem } = useCreate(addRoom, setRooms, setIsModalVisible);

  const toggleActiveStatus = async (roomId, currentStatus) => {
    try {
      await updateItem(roomId, { is_active: !currentStatus });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const toggleCleanStatus = async (roomId, currentStatus) => {
    try {
      await updateItem(roomId, { is_clean: !currentStatus });
    } catch (error) {
      console.error("Error toggling clean status:", error);
    }
  };

  const updateRoomStatus = async (roomId, newStatus) => {
    try {
      await updateItem(roomId, { room_status: newStatus });
    } catch (error) {
      console.error("Error updating room status:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.room_type) errors.room_type = "Please select a room type";
    if (!formData.room_number.trim())
      errors.room_number = "Please enter a room number";
    if (!formData.floor_number || formData.floor_number < 0)
      errors.floor_number = "Please enter valid floor number";
    if (!formData.room_status) errors.room_status = "Please select room status";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      if (editData) {
        await updateItem(editData.id, formData);
      } else {
        await createItem(formData);
      }

      setIsModalVisible(false);
      resetForm();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const showEditWindow = (roomToEdit) => {
    setEditData(roomToEdit);
    setFormData({
      room_type: roomToEdit.room_type,
      room_number: roomToEdit.room_number,
      floor_number: roomToEdit.floor_number,
      remarks: roomToEdit.remarks || "",
      is_clean: roomToEdit.is_clean,
      is_active: roomToEdit.is_active,
      room_status: roomToEdit.room_status || "Vacant",
    });
    showModal();
  };

  const navigateToRoomDetail = (roomId) => {
    navigate(`${adminPath.roomDetails.replace(":id", roomId)}`);
  };

  const resetForm = () => {
    setFormData({
      room_type: "",
      room_number: "",
      floor_number: 1,
      remarks: "",
      is_clean: true,
      is_active: true,
      room_status: "Vacant",
    });
    setFormErrors({});
    setEditData(null);
  };

  const handleInputChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (formErrors[name]) {
      setFormErrors((prev) => ({
        ...prev,
        [name]: null,
      }));
    }
  };

  const roomStats = useMemo(() => {
    if (!rooms?.data) return null;

    const stats = {
      total: 0,
      byStatus: {},
      byFloor: {},
      clean: 0,
      dirty: 0,
      active: 0,
      inactive: 0,
      floors: new Set(),
    };

    rooms.data.forEach((room) => {
      stats.total++;
      const status = room.room_status || "Vacant";
      stats.byStatus[status] = (stats.byStatus[status] || 0) + 1;
      const floor = room.floor_number || "Unknown";
      stats.byFloor[floor] = (stats.byFloor[floor] || 0) + 1;
      stats.floors.add(floor);
      if (room.is_clean) stats.clean++;
      else stats.dirty++;
      if (room.is_active) stats.active++;
      else stats.inactive++;
    });

    return stats;
  }, [rooms]);

  const filteredData = useMemo(() => {
    if (!rooms?.data) return [];

    let data = rooms.data.filter(
      (record) =>
        record?.room_number
          ?.toLowerCase()
          .includes(searchInput.toLowerCase() || "") ||
        record?.room_type_name
          ?.toLowerCase()
          .includes(searchInput.toLowerCase() || "")
    );

    if (filters.status) {
      data = data.filter((room) => room.room_status === filters.status);
    }

    if (filters.floor) {
      data = data.filter((room) => room.floor_number === filters.floor);
    }

    if (filters.cleanStatus !== null) {
      data = data.filter((room) => room.is_clean === filters.cleanStatus);
    }

    if (filters.activeStatus !== null) {
      data = data.filter((room) => room.is_active === filters.activeStatus);
    }

    if (sortConfig.key) {
      data.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (sortConfig.key === "room_number") {
          return sortConfig.direction === "asc"
            ? aValue?.localeCompare(bValue)
            : bValue?.localeCompare(aValue);
        }

        if (sortConfig.key === "floor_number") {
          return sortConfig.direction === "asc"
            ? (aValue || 0) - (bValue || 0)
            : (bValue || 0) - (aValue || 0);
        }

        return sortConfig.direction === "asc"
          ? String(aValue).localeCompare(String(bValue))
          : String(bValue).localeCompare(String(aValue));
      });
    } else {
      data.sort((a, b) => a?.room_number?.localeCompare(b?.room_number));
    }

    return data;
  }, [rooms, searchInput, filters, sortConfig]);

  const showModal = () => {
    setIsModalVisible(true);
  };

  const handleCancel = () => {
    setIsModalVisible(false);
    resetForm();
  };

  const handleSearch = (value) => {
    setSearchInput(value);
  };

  const clearSearch = () => {
    setSearchInput("");
  };

  const getStatusConfig = (status) => {
    const statusOption = roomStatusOptions.find((opt) => opt.value === status);
    return statusOption || roomStatusOptions[0];
  };

  const getAvailableStatusOptions = (currentStatus) => {
    return roomStatusOptions.filter((option) => option.value !== currentStatus);
  };

  const handleFilterChange = (filterName, value) => {
    setFilters((prev) => ({
      ...prev,
      [filterName]: value === prev[filterName] ? null : value,
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      status: null,
      floor: null,
      cleanStatus: null,
      activeStatus: null,
    });
    setSortConfig({ key: null, direction: "asc" });
    setSearchInput("");
  };

  const hasActiveFilters =
    Object.values(filters).some((val) => val !== null) || searchInput;
  const hasActiveSort = sortConfig.key !== null;

  const columns = [
    {
      accessor: "index",
      Header: "#",
      sortable: false,
      Cell: ({ row }) => (
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {row.index + 1}
        </span>
      ),
    },
    {
      accessor: "room_number",
      Header: "Room Number",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "room_type_name",
      Header: "Room Type",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-sm text-gray-700 dark:text-gray-300">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "floor_number",
      Header: "Floor",
      sortable: true,
      Cell: ({ value }) => (
        <div className="flex items-center gap-1.5">
          <LayoutGrid className="w-3.5 h-3.5 text-gray-500" />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {value || "--"}
          </span>
        </div>
      ),
    },
    {
      accessor: "room_status",
      Header: "Room Status",
      sortable: true,
      Cell: ({ value, row }) => {
        const currentStatus = value || "Vacant";
        const statusConfig = getStatusConfig(currentStatus);
        const StatusIcon = statusConfig.icon;
        const availableOptions = getAvailableStatusOptions(currentStatus);

        return (
          <div className="relative inline-block">
            <select
              value={currentStatus}
              onChange={(e) => {
                e.stopPropagation();
                updateRoomStatus(row.id, e.target.value);
              }}
              onClick={(e) => e.stopPropagation()}
              className={`appearance-none pl-9 pr-8 py-2 text-xs font-bold rounded-lg border-2 cursor-pointer transition-all duration-200 hover:shadow-md focus:ring-2 focus:ring-opacity-50 focus:outline-none ${statusConfig.lightColor} ${statusConfig.textColor} ${statusConfig.borderColor} focus:${statusConfig.ringColor}`}
            >
              <option key={currentStatus} value={currentStatus}>
                {statusConfig.label}
              </option>
              {availableOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <StatusIcon
              className={`absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 ${statusConfig.textColor} pointer-events-none`}
            />
            <ChevronDown
              className={`absolute right-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 ${statusConfig.textColor} pointer-events-none`}
            />
          </div>
        );
      },
    },
    {
      accessor: "is_clean",
      Header: "Clean Status",
      sortable: true,
      Cell: ({ value, row }) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleCleanStatus(row.id, value);
          }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:shadow-md ${
            value
              ? "bg-green-100 text-green-700 hover:bg-green-200"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <div
            className={`w-2 h-2 rounded-full ${
              value ? "bg-green-500" : "bg-gray-400"
            }`}
          />
          {value ? "Clean" : "Dirty"}
        </button>
      ),
    },
    {
      accessor: "is_active",
      Header: "Status",
      sortable: true,
      Cell: ({ value, row }) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleActiveStatus(row.id, value);
          }}
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 hover:shadow-md ${
            value
              ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          <div
            className={`w-2 h-2 rounded-full ${
              value ? "bg-blue-500" : "bg-gray-400"
            }`}
          />
          {value ? "Active" : "Inactive"}
        </button>
      ),
    },
    {
      accessor: "action",
      Header: "Action",
      sortable: false,
      Cell: ({ row }) => (
        <div className="flex gap-2">
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-indigo-50 to-indigo-100 text-indigo-700 hover:from-indigo-100 hover:to-indigo-200 transition-all duration-200 shadow-sm hover:shadow"
            onClick={(e) => {
              e.stopPropagation();
              navigateToRoomDetail(row.id);
            }}
          >
            <Eye className="w-3.5 h-3.5" />
            View
          </button>
          <button
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 hover:from-blue-100 hover:to-blue-200 transition-all duration-200 shadow-sm hover:shadow"
            onClick={(e) => {
              e.stopPropagation();
              showEditWindow(row);
            }}
          >
            <Edit className="w-3.5 h-3.5" />
            Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/20 dark:from-gray-900 dark:via-gray-900 dark:to-gray-900 p-4 sm:p-6 lg:p-8">
        <div className="max-w-[1600px] mx-auto space-y-6">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-purple-900 dark:from-white dark:via-blue-200 dark:to-purple-200 bg-clip-text text-transparent">
                Room Management
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Monitor and manage all rooms in real-time
              </p>
            </div>
            <button
              onClick={showModal}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 via-blue-500 to-purple-600 hover:from-blue-700 hover:via-blue-600 hover:to-purple-700 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="w-5 h-5" />
              Add New Room
            </button>
          </div>

          {/* Statistics Cards */}
          {roomStats && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              <div className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -mr-16 -mt-16" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                      <Building className="w-6 h-6 text-white" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-blue-500" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Total Rooms
                  </h3>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {roomStats.total}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Across {roomStats.floors.size} floors
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-400/10 to-transparent rounded-full -mr-16 -mt-16" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl shadow-lg">
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      {roomStats.total > 0
                        ? Math.round(
                            ((roomStats.byStatus.Vacant || 0) /
                              roomStats.total) *
                              100
                          )
                        : 0}
                      %
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Available
                  </h3>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {roomStats.byStatus.Vacant || 0}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Ready for booking
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full -mr-16 -mt-16" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                      <Home className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                      {roomStats.total > 0
                        ? Math.round(
                            ((roomStats.byStatus.Occupied || 0) /
                              roomStats.total) *
                              100
                          )
                        : 0}
                      %
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Occupied
                  </h3>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {roomStats.byStatus.Occupied || 0}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Currently in use
                  </p>
                </div>
              </div>

              <div className="group relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-400/10 to-transparent rounded-full -mr-16 -mt-16" />
                <div className="relative p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
                      <Sparkles className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      {Math.round((roomStats.clean / roomStats.total) * 100)}%
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Clean Rooms
                  </h3>
                  <p className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
                    {roomStats.clean}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Maintenance ready
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Status Overview Cards */}
          {roomStats && (
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    Room Status Overview
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                    Click any status to filter rooms
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Filter className="w-4 h-4" />
                    <span className="hidden sm:inline">Quick Filter</span>
                  </div>
                  {(hasActiveFilters || hasActiveSort) && (
                    <button
                      onClick={clearAllFilters}
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-red-50 to-red-100 hover:from-red-100 hover:to-red-200 text-red-700 rounded-xl text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow"
                    >
                      <X className="w-4 h-4" />
                      Clear All
                    </button>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {roomStatusOptions.map((status) => {
                  const StatusIcon = status.icon;
                  const count = roomStats.byStatus[status.value] || 0;
                  const percentage =
                    roomStats.total > 0
                      ? Math.round((count / roomStats.total) * 100)
                      : 0;
                  const isActive = filters.status === status.value;

                  return (
                    <button
                      key={status.value}
                      onClick={() => handleFilterChange("status", status.value)}
                      className={`group relative overflow-hidden p-4 rounded-xl transition-all duration-300 border-2 ${
                        isActive
                          ? `${status.borderColor} ${status.lightColor} shadow-lg ring-4 ${status.ringColor} ring-opacity-20 scale-105`
                          : `border-gray-200 dark:border-gray-700 hover:${status.borderColor} hover:${status.lightColor} hover:shadow-md`
                      }`}
                    >
                      <div className="absolute top-2 right-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <StatusIcon className="w-10 h-10" />
                      </div>
                      <div className="relative space-y-2">
                        <div
                          className={`flex items-center gap-1.5 text-xs font-bold ${status.textColor}`}
                        >
                          <StatusIcon className="w-4 h-4" />
                          <span className="truncate">{status.label}</span>
                        </div>
                        <div className="flex items-baseline justify-between">
                          <p
                            className={`text-3xl font-bold ${status.textColor}`}
                          >
                            {count}
                          </p>
                          <span
                            className={`text-xs font-semibold ${status.textColor} bg-white/50 px-1.5 py-0.5 rounded-full`}
                          >
                            {percentage}%
                          </span>
                        </div>
                        <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${status.color} transition-all duration-500`}
                            style={{
                              width: `${percentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Table Section */}
          <div className="rounded-2xl shadow-xl  overflow-hidden">
            <AdvancedTable
              columns={columns}
              data={filteredData || []}
              loading={loading}
              title="Room List"
              description="Manage and monitor all rooms in your property"
              searchPlaceholder="Search rooms by number or type..."
              searchValue={searchInput}
              onSearch={handleSearch}
              onClearSearch={clearSearch}
              hideAddButton={true}
              additionalFilters={
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={filters.floor || ""}
                    onChange={(e) =>
                      handleFilterChange(
                        "floor",
                        e.target.value ? parseInt(e.target.value) : null
                      )
                    }
                    className="px-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-all hover:border-gray-300"
                  >
                    <option value="">All Floors</option>
                    {roomStats &&
                      Array.from(roomStats.floors)
                        .sort()
                        .map((floor) => (
                          <option key={floor} value={floor}>
                            Floor {floor}
                          </option>
                        ))}
                  </select>

                  <select
                    value={
                      filters.cleanStatus === null
                        ? ""
                        : filters.cleanStatus.toString()
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        "cleanStatus",
                        e.target.value === "" ? null : e.target.value === "true"
                      )
                    }
                    className="px-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-all hover:border-gray-300"
                  >
                    <option value="">All Clean Status</option>
                    <option value="true">Clean</option>
                    <option value="false">Dirty</option>
                  </select>

                  <select
                    value={
                      filters.activeStatus === null
                        ? ""
                        : filters.activeStatus.toString()
                    }
                    onChange={(e) =>
                      handleFilterChange(
                        "activeStatus",
                        e.target.value === "" ? null : e.target.value === "true"
                      )
                    }
                    className="px-4 py-2 border-2 border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white transition-all hover:border-gray-300"
                  >
                    <option value="">All Status</option>
                    <option value="true">Active</option>
                    <option value="false">Inactive</option>
                  </select>
                </div>
              }
              emptyState={
                <div className="text-center py-16">
                  <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-lg">
                    <AlertCircle className="w-12 h-12 text-blue-500 dark:text-gray-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">
                    No rooms found
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto text-sm">
                    {hasActiveFilters
                      ? "No rooms match your current filters. Try adjusting your search criteria."
                      : "Get started by adding your first room to the system"}
                  </p>
                  <button
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    onClick={showModal}
                  >
                    <Plus className="w-5 h-5" />
                    Add New Room
                  </button>
                </div>
              }
            />
          </div>
        </div>

        {/* Add/Edit Room Modal */}
        <AdvancedModal
          open={isModalVisible}
          onClose={handleCancel}
          title={
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                {editData ? (
                  <Edit className="w-5 h-5 text-white" />
                ) : (
                  <Plus className="w-5 h-5 text-white" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {editData ? "Edit Room" : "Add New Room"}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {editData
                    ? "Update room information"
                    : "Fill in the details to create a new room"}
                </p>
              </div>
            </div>
          }
          size="lg"
          actions={[
            <button
              key="back"
              className="px-5 py-2.5 text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 shadow-sm"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>,
            <button
              key="submit"
              type="button"
              className={`px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg ${
                isSubmitting ? "opacity-75 cursor-not-allowed" : ""
              }`}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Spin size="small" />
                  {editData ? "Updating..." : "Creating..."}
                </span>
              ) : editData ? (
                "Update Room"
              ) : (
                "Create Room"
              )}
            </button>,
          ]}
        >
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Room Type <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-4 py-3 border-2 ${
                    formErrors.room_type
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-200 dark:border-gray-600 focus:ring-blue-500"
                  } rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all`}
                  value={formData.room_type}
                  onChange={(e) =>
                    handleInputChange("room_type", e.target.value)
                  }
                  disabled={isSubmitting}
                >
                  <option value="">Select room type</option>
                  {roomTypes?.data?.map((roomType) => (
                    <option key={roomType.id} value={roomType.id}>
                      {roomType.name}
                    </option>
                  ))}
                </select>
                {formErrors.room_type && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.room_type}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Room Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 border-2 ${
                    formErrors.room_number
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-200 dark:border-gray-600 focus:ring-blue-500"
                  } rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all`}
                  value={formData.room_number}
                  onChange={(e) =>
                    handleInputChange("room_number", e.target.value)
                  }
                  disabled={isSubmitting}
                  placeholder="Enter room number"
                />
                {formErrors.room_number && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.room_number}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Floor Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  className={`w-full px-4 py-3 border-2 ${
                    formErrors.floor_number
                      ? "border-red-500 focus:ring-red-500"
                      : "border-gray-200 dark:border-gray-600 focus:ring-blue-500"
                  } rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all`}
                  value={formData.floor_number}
                  onChange={(e) =>
                    handleInputChange("floor_number", parseInt(e.target.value))
                  }
                  disabled={isSubmitting}
                  placeholder="Enter floor number"
                />
                {formErrors.floor_number && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.floor_number}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Room Status <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  {(() => {
                    const statusConfig = getStatusConfig(formData.room_status);
                    const StatusIcon = statusConfig.icon;
                    return (
                      <>
                        <select
                          className={`w-full appearance-none pl-12 pr-10 py-3 border-2 ${
                            formErrors.room_status
                              ? "border-red-500 focus:ring-red-500"
                              : `${statusConfig.borderColor} focus:${statusConfig.ringColor}`
                          } rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:border-transparent dark:bg-gray-700 dark:text-white font-semibold ${
                            statusConfig.lightColor
                          } ${
                            statusConfig.textColor
                          } cursor-pointer transition-all duration-200`}
                          value={formData.room_status}
                          onChange={(e) =>
                            handleInputChange("room_status", e.target.value)
                          }
                          disabled={isSubmitting}
                        >
                          {roomStatusOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        <StatusIcon
                          className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${statusConfig.textColor} pointer-events-none`}
                        />
                        <ChevronDown
                          className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 ${statusConfig.textColor} pointer-events-none`}
                        />
                      </>
                    );
                  })()}
                </div>
                {formErrors.room_status && (
                  <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-4 h-4" />
                    {formErrors.room_status}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Active Status
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleInputChange("is_active", !formData.is_active)
                  }
                  className={`relative inline-flex items-center h-8 rounded-full w-14 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                    formData.is_active
                      ? "bg-gradient-to-r from-blue-600 to-blue-500"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                >
                  <span
                    className={`inline-block w-6 h-6 transform transition-transform duration-300 ${
                      formData.is_active ? "translate-x-7" : "translate-x-1"
                    } bg-white rounded-full shadow-lg`}
                  />
                </button>
                <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  {formData.is_active ? "Active" : "Inactive"}
                </p>
              </div>

              <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl border-2 border-gray-200 dark:border-gray-600">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                  Clean Status
                </label>
                <button
                  type="button"
                  onClick={() =>
                    handleInputChange("is_clean", !formData.is_clean)
                  }
                  className={`relative inline-flex items-center h-8 rounded-full w-14 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 ${
                    formData.is_clean
                      ? "bg-gradient-to-r from-green-600 to-green-500"
                      : "bg-gray-300 dark:bg-gray-600"
                  }`}
                >
                  <span
                    className={`inline-block w-6 h-6 transform transition-transform duration-300 ${
                      formData.is_clean ? "translate-x-7" : "translate-x-1"
                    } bg-white rounded-full shadow-lg`}
                  />
                </button>
                <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                  {formData.is_clean ? "Clean" : "Dirty"}
                </p>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Remarks
              </label>
              <textarea
                className="w-full px-4 py-3 border-2 border-gray-200 dark:border-gray-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all resize-none"
                value={formData.remarks}
                onChange={(e) => handleInputChange("remarks", e.target.value)}
                disabled={isSubmitting}
                placeholder="Enter any remarks about this room..."
                rows="4"
              />
            </div>
          </form>
        </AdvancedModal>
      </div>
    </AdminLayout>
  );
}

export default RoomManage;
