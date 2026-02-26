import { useCallback, useState } from "react";
import { Spin } from "antd";
import { Plus, Edit, DollarSign } from "lucide-react";
import useCreate from "../../hooks/useCreate";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  addRoomTypeRate,
  getAllRatePlans,
  updateSingleRoomRate,
} from "../../services/roomService";
import { getAllRoomTypesUnderOrg } from "../../services/roomService";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";

function RoomRateManage() {
  const [editData, setEditData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedRatePlan, setSelectedRatePlan] = useState(null);

  // Custom form state
  const [formData, setFormData] = useState({
    room_type: "",
    name: "",
    base_price: "",
    max_discounted_price: "",
    remarks: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Memoize the API call functions to prevent infinite re-renders
  const fetchRatePlans = useCallback(() => {
    return getAllRatePlans({ all: true });
  }, []);

  const fetchRoomTypes = useCallback(() => {
    return getAllRoomTypesUnderOrg({ all: false });
  }, []);

  const {
    data: ratePlans,
    setData: setRatePlans,
    loading,
  } = useRead(fetchRatePlans);

  const { data: roomTypes } = useRead(fetchRoomTypes);
  const { updateItem } = useUpdate(updateSingleRoomRate, setRatePlans);
  const { createItem } = useCreate(
    addRoomTypeRate,
    setRatePlans,
    setIsModalVisible
  );

  const toggleActiveStatus = async (ratePlanId, currentStatus) => {
    try {
      await updateItem(ratePlanId, { is_active: !currentStatus });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.room_type) errors.room_type = "Please select a room type";
    if (!formData.name.trim()) errors.name = "Please enter a rate plan name";
    if (!formData.base_price || parseFloat(formData.base_price) <= 0)
      errors.base_price = "Please enter a valid base price";
    if (
      !formData.max_discounted_price ||
      parseFloat(formData.max_discounted_price) <= 0
    )
      errors.max_discounted_price = "Please enter a valid discounted price";
    if (
      parseFloat(formData.max_discounted_price) >
      parseFloat(formData.base_price)
    )
      errors.max_discounted_price =
        "Discounted price cannot be higher than base price";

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
      const submitData = {
        room_type: formData.room_type,
        name: formData.name,
        base_price: parseFloat(formData.base_price),
        max_discounted_price: parseFloat(formData.max_discounted_price),
        remarks: formData.remarks,
        org: "15",
      };

      if (editData) {
        await updateItem(editData.id, submitData);
      } else {
        await createItem(submitData);
      }

      setIsModalVisible(false);
      resetForm();
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const showEditWindow = (ratePlanToEdit) => {
    setEditData(ratePlanToEdit);
    setFormData({
      room_type: ratePlanToEdit.room_type.toString(),
      name: ratePlanToEdit.name,
      base_price: ratePlanToEdit.base_price,
      max_discounted_price: ratePlanToEdit.max_discounted_price,
      remarks: ratePlanToEdit.remarks || "",
    });
    showModal();
  };

  const showDetailModal = (ratePlan) => {
    setSelectedRatePlan(ratePlan);
    setIsDetailModalVisible(true);
  };

  const resetForm = () => {
    setFormData({
      room_type: "",
      name: "",
      base_price: "",
      max_discounted_price: "",
      remarks: "",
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

  const filteredData = ratePlans?.data
    ?.filter(
      (record) =>
        record?.name?.toLowerCase().includes(searchInput.toLowerCase() || "") ||
        record?.room_type_name
          ?.toLowerCase()
          .includes(searchInput.toLowerCase() || "")
    )
    ?.sort((a, b) => a?.name?.localeCompare(b?.name));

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

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const columns = [
    {
      accessor: "index",
      Header: "#",
      sortable: false,
      Cell: ({ row }) => <span className="text-gray-500">{row.index + 1}</span>,
    },
    {
      accessor: "room_type_name",
      Header: "Room Type",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "name",
      Header: "Rate Plan Name",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "base_price",
      Header: "Base Price",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-green-600 dark:text-green-400 font-semibold">
          {value ? formatCurrency(value) : "--"}
        </span>
      ),
    },
    {
      accessor: "max_discounted_price",
      Header: "Max Discounted Price",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-blue-600 dark:text-blue-400 font-semibold">
          {value ? formatCurrency(value) : "--"}
        </span>
      ),
    },
    {
      accessor: "remarks",
      Header: "Remarks",
      sortable: false,
      Cell: ({ value }) => (
        <span className="text-gray-700 dark:text-gray-300 truncate max-w-xs">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "is_active",
      Header: "Status",
      sortable: true,
      Cell: ({ value, row }) => (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleActiveStatus(row.id, value);
            }}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
              value ? "bg-blue-600" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block w-4 h-4 transform transition-transform ${
                value ? "translate-x-6" : "translate-x-1"
              } bg-white rounded-full`}
            />
          </button>
          <span className="text-sm font-medium">
            {value ? "Active" : "Inactive"}
          </span>
        </div>
      ),
    },
    {
      accessor: "action",
      Header: "Action",
      sortable: false,
      Cell: ({ row }) => (
        <div className="flex space-x-2">
          <button
            className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all duration-200 shadow-sm"
            onClick={(e) => {
              e.stopPropagation();
              showEditWindow(row);
            }}
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="h-full">
        <AdvancedTable
          columns={columns}
          data={filteredData || []}
          loading={loading}
          title="Rate Plans"
          description="Manage all room type rate plans in your system"
          searchPlaceholder="Search rate plans..."
          searchValue={searchInput}
          onSearch={handleSearch}
          onClearSearch={clearSearch}
          onAdd={showModal}
          onRowClick={showDetailModal}
          emptyState={
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <DollarSign className="w-10 h-10 text-blue-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No rate plans found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Get started by adding a new rate plan to your system
              </p>
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                onClick={showModal}
              >
                <Plus className="w-5 h-5" />
                Add New Rate Plan
              </button>
            </div>
          }
        />

        {/* Detail View Modal */}
        <AdvancedModal
          open={isDetailModalVisible}
          onClose={() => setIsDetailModalVisible(false)}
          title="Rate Plan Details"
          size="lg"
          hideFooter={true}
        >
          {selectedRatePlan && (
            <div className="space-y-6">
              {/* Header with basic info */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {selectedRatePlan.name}
                  </h2>
                  <div className="flex items-center gap-4 mt-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        selectedRatePlan.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {selectedRatePlan.is_active ? "Active" : "Inactive"}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {selectedRatePlan.room_type_name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pricing Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
                    <label className="block text-sm font-medium text-green-600 dark:text-green-400 mb-1">
                      Base Price
                    </label>
                    <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                      {formatCurrency(selectedRatePlan.base_price)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Room Type
                    </label>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {selectedRatePlan.room_type_name || "--"}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                    <label className="block text-sm font-medium text-blue-600 dark:text-blue-400 mb-1">
                      Maximum Discounted Price
                    </label>
                    <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                      {formatCurrency(selectedRatePlan.max_discounted_price)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Created On
                    </label>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {new Date(selectedRatePlan.added_on).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              {/* Remarks */}
              {selectedRatePlan.remarks && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    Remarks
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
                    {selectedRatePlan.remarks}
                  </p>
                </div>
              )}

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Last Updated
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    {new Date(selectedRatePlan.updated_on).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Plan ID
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    #{selectedRatePlan.id}
                  </p>
                </div>
              </div>
            </div>
          )}
        </AdvancedModal>

        {/* Add/Edit Rate Plan Modal */}
        <AdvancedModal
          open={isModalVisible}
          onClose={handleCancel}
          title={editData ? "Edit Rate Plan" : "Add New Rate Plan"}
          size="lg"
          actions={[
            <button
              key="back"
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all duration-200 shadow-sm"
              onClick={handleCancel}
              disabled={isSubmitting}
            >
              Cancel
            </button>,
            <button
              key="submit"
              type="button"
              className={`px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-500 rounded-lg hover:from-blue-700 hover:to-blue-600 transition-all duration-200 shadow-sm ${
                isSubmitting ? "opacity-75 cursor-not-allowed" : ""
              }`}
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <Spin size="small" className="mr-2" />
                  {editData ? "Updating..." : "Creating..."}
                </span>
              ) : editData ? (
                "Update Rate Plan"
              ) : (
                "Create Rate Plan"
              )}
            </button>,
          ]}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Room Type <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-3 py-2 border ${
                    formErrors.room_type ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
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
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.room_type}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Rate Plan Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-3 py-2 border ${
                    formErrors.name ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  disabled={isSubmitting}
                  placeholder="Enter rate plan name"
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Base Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`w-full px-3 py-2 border ${
                    formErrors.base_price ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.base_price}
                  onChange={(e) =>
                    handleInputChange("base_price", e.target.value)
                  }
                  disabled={isSubmitting}
                  placeholder="Enter base price"
                />
                {formErrors.base_price && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.base_price}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Discounted Price (₹){" "}
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`w-full px-3 py-2 border ${
                    formErrors.max_discounted_price
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.max_discounted_price}
                  onChange={(e) =>
                    handleInputChange("max_discounted_price", e.target.value)
                  }
                  disabled={isSubmitting}
                  placeholder="Enter maximum discounted price"
                />
                {formErrors.max_discounted_price && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.max_discounted_price}
                  </p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Remarks
              </label>
              <textarea
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                value={formData.remarks}
                onChange={(e) => handleInputChange("remarks", e.target.value)}
                disabled={isSubmitting}
                placeholder="Enter any remarks or notes about this rate plan"
                rows="3"
              />
            </div>
          </form>
        </AdvancedModal>
      </div>
    </AdminLayout>
  );
}

export default RoomRateManage;
