import { useState, useCallback, useEffect } from "react";
import { Tag, Avatar, Badge, Switch, message } from "antd";
import {
  Users,
  CheckCircle,
  Clock,
  Mail,
  Phone,
  MapPin,
  Shield,
  TrendingUp,
} from "lucide-react";
import useRead from "../../hooks/useRead";
import AdminLayout from "../../components/layout/AdminLayout";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";
import { staffListToVerify, verifyStaffs } from "../../services/profileService";

function StaffListManage() {
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [staffToApprove, setStaffToApprove] = useState(null);
  const [activeTab, setActiveTab] = useState("pending");
  const [localStaffData, setLocalStaffData] = useState([]);

  // Memoize the API call function to prevent infinite re-renders
  const fetchStaffList = useCallback(() => {
    return staffListToVerify();
  }, []);

  const { data: staffData, loading, refetch } = useRead(fetchStaffList);

  // Update local state when staffData changes
  useEffect(() => {
    if (staffData?.staff_profiles) {
      setLocalStaffData(staffData.staff_profiles);
    }
  }, [staffData]);

  // Direct API call for updates without useUpdate hook
  const handleUpdateStaff = async (staffId, updateData) => {
    try {
      const response = await verifyStaffs({ id: staffId, ...updateData });

      if (response?.data?.success) {
        message.success(response.data.message || "Staff updated successfully");

        // Update local state
        setLocalStaffData((prev) =>
          prev.map((staff) =>
            staff.staff_id === staffId
              ? { ...staff, ...updateData, ...response.data.updated_data }
              : staff
          )
        );

        return true;
      } else {
        message.error(response?.data?.message || "Failed to update staff");
        return false;
      }
    } catch (error) {
      console.error("Update error:", error);
      message.error(error.response?.data?.message || "Something went wrong");
      return false;
    }
  };

  const handleApproveStaff = async (staff) => {
    setStaffToApprove(staff);
    setIsModalVisible(true);
  };

  const confirmApprove = async () => {
    if (!staffToApprove) return;

    try {
      const success = await handleUpdateStaff(staffToApprove.staff_id, {
        staff_id: staffToApprove.staff_id,
        is_verified_hotel_staff: "true",
        is_active: true,
      });

      if (success) {
        setIsModalVisible(false);
        setStaffToApprove(null);
        // Optionally refetch to ensure data consistency
        refetch();
      }
    } catch (error) {
      console.error("Error approving staff:", error);
      message.error("Failed to approve staff");
    }
  };

  const toggleActiveStatus = async (staffId, currentStatus) => {
    try {
      await handleUpdateStaff(staffId, {
        staff_id: staffId,
        is_active: !currentStatus,
      });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const toggleVerificationStatus = async (staffId, currentStatus) => {
    try {
      await handleUpdateStaff(staffId, {
        staff_id: staffId,
        is_verified_hotel_staff: (!currentStatus).toString(),
      });
    } catch (error) {
      console.error("Error toggling verification status:", error);
    }
  };

  const showDetailModal = (staff) => {
    setSelectedStaff(staff);
    setIsDetailModalVisible(true);
  };

  const handleSearch = (value) => {
    setSearchInput(value);
  };

  const clearSearch = () => {
    setSearchInput("");
  };

  const filteredData = localStaffData
    ?.filter(
      (staff) =>
        staff?.name?.toLowerCase().includes(searchInput.toLowerCase() || "") ||
        staff?.email?.toLowerCase().includes(searchInput.toLowerCase() || "") ||
        staff?.department
          ?.toLowerCase()
          .includes(searchInput.toLowerCase() || "") ||
        staff?.mobile?.includes(searchInput || "")
    )
    ?.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  const pendingStaff =
    filteredData?.filter((staff) => !staff.is_verified_hotel_staff) || [];
  const verifiedStaff =
    filteredData?.filter((staff) => staff.is_verified_hotel_staff) || [];

  // Improved tab switching with better state management
  const handleTabChange = (tabKey) => {
    setActiveTab(tabKey);
    // Clear search when switching tabs for better UX
    setSearchInput("");
  };

  const getStatusBadge = (staff) => {
    if (!staff.is_verified_hotel_staff) {
      return <Badge status="warning" text="Pending Verification" />;
    }
    if (staff.is_resigned) {
      return <Badge status="error" text="Resigned" />;
    }
    if (!staff.is_active) {
      return <Badge status="default" text="Inactive" />;
    }
    return <Badge status="success" text="Active" />;
  };

  const getRoleTag = (staff) => {
    if (staff.is_hotel_admin) {
      return (
        <Tag color="purple" icon={<Shield size={12} />}>
          Admin
        </Tag>
      );
    }
    return <Tag color="blue">Staff</Tag>;
  };

  const staffColumns = (isVerifiedTab = false) => [
    {
      accessor: "staff_info",
      Header: "Staff Member",
      sortable: true,
      Cell: ({ row }) => (
        <div className="flex items-center gap-3">
          <Avatar
            size={40}
            src={row.picture}
            icon={<Users className="w-5 h-5" />}
            className="border-2 border-gray-200 dark:border-gray-600"
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-gray-800 dark:text-white truncate">
                {row.name}
              </h4>
              {getRoleTag(row)}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
              {row.designation} • {row.department}
            </p>
          </div>
        </div>
      ),
    },
    {
      accessor: "contact",
      Header: "Contact",
      sortable: false,
      Cell: ({ row }) => (
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-sm">
            <Mail className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-300 truncate">
              {row.email}
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <Phone className="w-4 h-4 text-gray-400" />
            <span className="text-gray-600 dark:text-gray-300">
              {row.mobile}
            </span>
          </div>
        </div>
      ),
    },
    {
      accessor: "status",
      Header: "Status",
      sortable: true,
      Cell: ({ row }) => (
        <div className="flex flex-col gap-1">
          {getStatusBadge(row)}
          <span className="text-xs text-gray-500">
            Since {new Date(row.created_at).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    ...(isVerifiedTab
      ? [
          {
            accessor: "active_status",
            Header: "Active Status",
            sortable: true,
            Cell: ({ row }) => (
              <div className="flex items-center gap-2">
                <Switch
                  checked={row.is_active}
                  onChange={() =>
                    toggleActiveStatus(row.staff_id, row.is_active)
                  }
                  size="small"
                  className={row.is_active ? "bg-green-500" : ""}
                />
                <span className="text-sm font-medium">
                  {row.is_active ? "Active" : "Inactive"}
                </span>
              </div>
            ),
          },
          {
            accessor: "verification_toggle",
            Header: "Verification",
            sortable: true,
            Cell: ({ row }) => (
              <div className="flex items-center gap-2">
                <Switch
                  checked={row.is_verified_hotel_staff}
                  onChange={() =>
                    toggleVerificationStatus(
                      row.staff_id,
                      row.is_verified_hotel_staff
                    )
                  }
                  size="small"
                  className={row.is_verified_hotel_staff ? "bg-blue-500" : ""}
                />
                <span className="text-sm font-medium">
                  {row.is_verified_hotel_staff ? "Verified" : "Unverified"}
                </span>
              </div>
            ),
          },
        ]
      : [
          {
            accessor: "verification",
            Header: "Verification",
            sortable: true,
            Cell: ({ row }) => (
              <div className="flex items-center gap-2">
                {row.is_verified_hotel_staff ? (
                  <div className="flex items-center gap-1 text-green-600">
                    <CheckCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">Verified</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-amber-600">
                    <Clock className="w-4 h-4" />
                    <span className="text-sm font-medium">Pending</span>
                  </div>
                )}
              </div>
            ),
          },
        ]),
    {
      accessor: "action",
      Header: "Action",
      sortable: false,
      Cell: ({ row }) => (
        <div className="flex space-x-2">
          {!row.is_verified_hotel_staff && (
            <button
              className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-all duration-200 shadow-sm border border-green-200"
              onClick={(e) => {
                e.stopPropagation();
                handleApproveStaff(row);
              }}
            >
              <CheckCircle className="w-4 h-4" />
              Approve
            </button>
          )}
          <button
            className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all duration-200 shadow-sm border border-blue-200"
            onClick={(e) => {
              e.stopPropagation();
              showDetailModal(row);
            }}
          >
            <Users className="w-4 h-4" />
            View
          </button>
        </div>
      ),
    },
  ];

  const StatCard = ({ title, value, icon, color, trend }) => (
    <div
      className={`p-6 rounded-2xl border-2 bg-gradient-to-br ${color} backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-lg`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-300 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-800 dark:text-white">
            {value}
          </p>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-xs text-green-600 font-medium">
                {trend}
              </span>
            </div>
          )}
        </div>
        <div className="p-3 rounded-full bg-white/50 dark:bg-gray-800/50">
          {icon}
        </div>
      </div>
    </div>
  );

  const CustomTab = ({ tabKey, label, count, icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(tabKey)}
      className={`flex items-center gap-3 px-6 py-4 rounded-xl transition-all duration-300 border-2 ${
        isActive
          ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white border-transparent shadow-lg scale-105"
          : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:scale-102"
      }`}
    >
      <div
        className={`p-2 rounded-lg ${
          isActive
            ? "bg-white/20"
            : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
        }`}
      >
        {icon}
      </div>
      <div className="flex flex-col items-start">
        <span className="font-semibold text-sm">{label}</span>
        <span
          className={`text-xs ${
            isActive ? "text-white/80" : "text-gray-500 dark:text-gray-500"
          }`}
        >
          {count} staff members
        </span>
      </div>
      <div
        className={`ml-auto px-2 py-1 rounded-full text-xs font-bold ${
          isActive
            ? "bg-white/20 text-white"
            : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400"
        }`}
      >
        {count}
      </div>
    </button>
  );

  return (
    <AdminLayout>
      <div className="h-full space-y-6">
        {/* Header Section */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-3">
            Staff Management
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Manage and verify staff members for{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              {staffData?.organization || "your organization"}
            </span>
          </p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard
            title="Total Staff"
            value={localStaffData.length || 0}
            icon={<Users className="w-6 h-6 text-blue-600" />}
            color="from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800"
          />
          <StatCard
            title="Pending Verification"
            value={pendingStaff.length}
            icon={<Clock className="w-6 h-6 text-amber-600" />}
            color="from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 border-amber-200 dark:border-amber-800"
          />
          <StatCard
            title="Verified Staff"
            value={verifiedStaff.length}
            icon={<CheckCircle className="w-6 h-6 text-green-600" />}
            color="from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800"
          />
        </div>

        {/* Custom Tabs */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <CustomTab
              tabKey="pending"
              label="Pending Verification"
              count={pendingStaff.length}
              icon={<Clock className="w-5 h-5" />}
              isActive={activeTab === "pending"}
              onClick={handleTabChange}
            />
            <CustomTab
              tabKey="verified"
              label="Verified Staff"
              count={verifiedStaff.length}
              icon={<CheckCircle className="w-5 h-5" />}
              isActive={activeTab === "verified"}
              onClick={handleTabChange}
            />
          </div>

          {/* Tab Content */}
          <div className="mt-4">
            {activeTab === "pending" && (
              <AdvancedTable
                columns={staffColumns(false)}
                data={pendingStaff}
                loading={loading}
                title="Pending Staff Verification"
                description="Staff members waiting for approval to access the system"
                searchPlaceholder="Search pending staff..."
                searchValue={searchInput}
                onSearch={handleSearch}
                onClearSearch={clearSearch}
                onRowClick={showDetailModal}
                emptyState={
                  <div className="text-center py-16">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-50 to-green-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                      <CheckCircle className="w-12 h-12 text-green-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      No Pending Verifications
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto text-lg">
                      All staff members have been verified. New staff
                      registrations will appear here automatically.
                    </p>
                  </div>
                }
              />
            )}

            {activeTab === "verified" && (
              <AdvancedTable
                columns={staffColumns(true)}
                data={verifiedStaff}
                loading={loading}
                title="Verified Staff Members"
                description="Manage active status and verification for approved staff"
                searchPlaceholder="Search verified staff..."
                searchValue={searchInput}
                onSearch={handleSearch}
                onClearSearch={clearSearch}
                onRowClick={showDetailModal}
                emptyState={
                  <div className="text-center py-16">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                      <Users className="w-12 h-12 text-blue-400 dark:text-gray-500" />
                    </div>
                    <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-3">
                      No Verified Staff
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto text-lg">
                      Approved staff members will appear here once they are
                      verified through the pending tab.
                    </p>
                  </div>
                }
              />
            )}
          </div>
        </div>

        {/* Rest of the modal code remains the same */}
        {/* Approval Confirmation Modal */}
        <AdvancedModal
          open={isModalVisible}
          onClose={() => {
            setIsModalVisible(false);
            setStaffToApprove(null);
          }}
          title="Approve Staff Member"
          size="md"
          actions={[
            <button
              key="cancel"
              className="px-6 py-3 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all duration-200 shadow-sm border border-gray-300"
              onClick={() => {
                setIsModalVisible(false);
                setStaffToApprove(null);
              }}
            >
              Cancel
            </button>,
            <button
              key="approve"
              className="px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-500 rounded-xl hover:from-green-700 hover:to-green-600 transition-all duration-200 shadow-sm flex items-center gap-2"
              onClick={confirmApprove}
            >
              <CheckCircle className="w-5 h-5" />
              Approve Staff
            </button>,
          ]}
        >
          {staffToApprove && (
            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 rounded-xl">
                <Avatar
                  size={60}
                  src={staffToApprove.picture}
                  icon={<Users className="w-8 h-8" />}
                  className="border-4 border-white shadow-lg"
                />
                <div>
                  <h4 className="font-bold text-lg text-gray-800 dark:text-white">
                    {staffToApprove.name}
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {staffToApprove.designation} • {staffToApprove.department}
                  </p>
                </div>
              </div>

              <div className="space-y-3 bg-gray-50 dark:bg-gray-700/50 p-4 rounded-xl">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Email:</span>
                  <span className="font-medium text-gray-800 dark:text-white">
                    {staffToApprove.email}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Mobile:</span>
                  <span className="font-medium text-gray-800 dark:text-white">
                    {staffToApprove.mobile}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">
                    Emergency Contact:
                  </span>
                  <span className="font-medium text-gray-800 dark:text-white">
                    {staffToApprove.emergency_contact}
                  </span>
                </div>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    Are you sure you want to approve this staff member? They
                    will gain full access to the system.
                  </p>
                </div>
              </div>
            </div>
          )}
        </AdvancedModal>

        {/* Staff Detail Modal - remains the same */}
        <AdvancedModal
          open={isDetailModalVisible}
          onClose={() => setIsDetailModalVisible(false)}
          title="Staff Details"
          size="lg"
          hideFooter={true}
        >
          {selectedStaff && (
            <div className="space-y-6">
              {/* Header with basic info */}
              <div className="flex items-start gap-4">
                <Avatar
                  size={80}
                  src={selectedStaff.picture}
                  icon={<Users className="w-8 h-8" />}
                  className="border-4 border-white dark:border-gray-800 shadow-lg"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-gray-800 dark:text-white truncate">
                      {selectedStaff.name}
                    </h2>
                    {getRoleTag(selectedStaff)}
                  </div>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-3">
                    {selectedStaff.designation} • {selectedStaff.department}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {getStatusBadge(selectedStaff)}
                    {selectedStaff.is_verified_hotel_staff ? (
                      <Tag color="green" icon={<CheckCircle size={12} />}>
                        Verified
                      </Tag>
                    ) : (
                      <Tag color="orange" icon={<Clock size={12} />}>
                        Pending Verification
                      </Tag>
                    )}
                  </div>
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    Contact Information
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="text-gray-800 dark:text-white">
                          {selectedStaff.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">Mobile</p>
                        <p className="text-gray-800 dark:text-white">
                          {selectedStaff.mobile}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-gray-400" />
                      <div>
                        <p className="text-sm text-gray-500">
                          Emergency Contact
                        </p>
                        <p className="text-gray-800 dark:text-white">
                          {selectedStaff.emergency_contact}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                      <div>
                        <p className="text-sm text-gray-500">Address</p>
                        <p className="text-gray-800 dark:text-white">
                          {selectedStaff.address}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Employment Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Employment Details
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Staff ID</p>
                      <p className="text-gray-800 dark:text-white font-medium">
                        #{selectedStaff.staff_id}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">User ID</p>
                      <p className="text-gray-800 dark:text-white font-medium">
                        #{selectedStaff.user_id}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Department</p>
                      <p className="text-gray-800 dark:text-white font-medium">
                        {selectedStaff.department}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Designation</p>
                      <p className="text-gray-800 dark:text-white font-medium">
                        {selectedStaff.designation}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Timeline Information */}
              <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  Timeline
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Joined On</p>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {new Date(selectedStaff.created_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Last Updated</p>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {new Date(selectedStaff.updated_at).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              {!selectedStaff.is_verified_hotel_staff && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <button
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 text-base font-medium text-white bg-gradient-to-r from-green-600 to-green-500 rounded-lg hover:from-green-700 hover:to-green-600 transition-all duration-200 shadow-sm"
                    onClick={() => {
                      setIsDetailModalVisible(false);
                      handleApproveStaff(selectedStaff);
                    }}
                  >
                    <CheckCircle className="w-5 h-5" />
                    Approve Staff Member
                  </button>
                </div>
              )}
            </div>
          )}
        </AdvancedModal>
      </div>
    </AdminLayout>
  );
}

export default StaffListManage;
