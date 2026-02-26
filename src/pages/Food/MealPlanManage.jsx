import { useState, useCallback } from "react";
import { Spin } from "antd";
import { Plus, Edit, Utensils } from "lucide-react";
import useCreate from "../../hooks/useCreate";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  addMealPlan,
  getAllMealPlans,
  updateMealPlan,
} from "../../services/mealPlanService";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";

function MealPlanManage() {
  const [editData, setEditData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedMealPlan, setSelectedMealPlan] = useState(null);

  // Custom form state
  const [formData, setFormData] = useState({
    code: "",
    plan_name: "",
    meal_plan_price: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Memoize the API call function to prevent infinite re-renders
  const fetchMealPlans = useCallback(() => {
    return getAllMealPlans({ all: true });
  }, []);

  const {
    data: mealPlans,
    setData: setMealPlans,
    loading,
  } = useRead(fetchMealPlans);

  // Rest of your component remains exactly the same...
  const { updateItem } = useUpdate(updateMealPlan, setMealPlans);
  const { createItem } = useCreate(
    addMealPlan,
    setMealPlans,
    setIsModalVisible
  );

  const toggleActiveStatus = async (mealPlanId, currentStatus) => {
    try {
      await updateItem(mealPlanId, { is_active: !currentStatus });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.code.trim()) errors.code = "Please enter a meal plan code";
    if (!formData.plan_name.trim())
      errors.plan_name = "Please enter a meal plan name";

    // Fix: Allow 0 but prevent negative values and empty values
    const price = parseFloat(formData.meal_plan_price);
    if (formData.meal_plan_price === "" || isNaN(price) || price < 0)
      errors.meal_plan_price = "Please enter a valid price";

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
        code: formData.code.toUpperCase(),
        plan_name: formData.plan_name,
        meal_plan_price: parseFloat(formData.meal_plan_price),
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

  const showEditWindow = (mealPlanToEdit) => {
    setEditData(mealPlanToEdit);
    setFormData({
      code: mealPlanToEdit.code,
      plan_name: mealPlanToEdit.plan_name,
      meal_plan_price: mealPlanToEdit.meal_plan_price,
    });
    showModal();
  };

  const showDetailModal = (mealPlan) => {
    setSelectedMealPlan(mealPlan);
    setIsDetailModalVisible(true);
  };

  const resetForm = () => {
    setFormData({
      code: "",
      plan_name: "",
      meal_plan_price: "",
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

  const filteredData = mealPlans?.data
    ?.filter(
      (record) =>
        record?.plan_name
          ?.toLowerCase()
          .includes(searchInput.toLowerCase() || "") ||
        record?.code?.toLowerCase().includes(searchInput.toLowerCase() || "")
    )
    ?.sort((a, b) => a?.plan_name?.localeCompare(b?.plan_name));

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
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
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
      accessor: "code",
      Header: "Plan Code",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-sm">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "plan_name",
      Header: "Meal Plan Name",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "meal_plan_price",
      Header: "Price",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-green-600 dark:text-green-400 font-semibold">
          {value ? formatCurrency(value) : "--"}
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
          title="Meal Plans"
          description="Manage all meal plans in your system"
          searchPlaceholder="Search meal plans..."
          searchValue={searchInput}
          onSearch={handleSearch}
          onClearSearch={clearSearch}
          onAdd={showModal}
          onRowClick={showDetailModal}
          emptyState={
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-orange-50 to-orange-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <Utensils className="w-10 h-10 text-orange-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No meal plans found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Get started by adding a new meal plan to your system
              </p>
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                onClick={showModal}
              >
                <Plus className="w-5 h-5" />
                Add New Meal Plan
              </button>
            </div>
          }
        />

        {/* Detail View Modal */}
        <AdvancedModal
          open={isDetailModalVisible}
          onClose={() => setIsDetailModalVisible(false)}
          title="Meal Plan Details"
          size="lg"
          hideFooter={true}
        >
          {selectedMealPlan && (
            <div className="space-y-6">
              {/* Header with basic info */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {selectedMealPlan.plan_name}
                  </h2>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">
                      {selectedMealPlan.code}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        selectedMealPlan.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {selectedMealPlan.is_active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Pricing Information */}
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
                  <label className="block text-sm font-medium text-orange-600 dark:text-orange-400 mb-2">
                    Meal Plan Price
                  </label>
                  <p className="text-3xl font-bold text-orange-700 dark:text-orange-300">
                    {formatCurrency(selectedMealPlan.meal_plan_price)}
                  </p>
                  <p className="text-sm text-orange-600 dark:text-orange-400 mt-2">
                    Per person, per day
                  </p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Created On
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    {new Date(selectedMealPlan.added_on).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Last Updated
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    {new Date(selectedMealPlan.updated_on).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Plan ID
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    #{selectedMealPlan.id}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                    Organization
                  </label>
                  <p className="text-gray-800 dark:text-white font-medium">
                    #{selectedMealPlan.org}
                  </p>
                </div>
              </div>
            </div>
          )}
        </AdvancedModal>

        {/* Add/Edit Meal Plan Modal */}
        <AdvancedModal
          open={isModalVisible}
          onClose={handleCancel}
          title={editData ? "Edit Meal Plan" : "Add New Meal Plan"}
          size="md"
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
              className={`px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-orange-600 to-orange-500 rounded-lg hover:from-orange-700 hover:to-orange-600 transition-all duration-200 shadow-sm ${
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
                "Update Meal Plan"
              ) : (
                "Create Meal Plan"
              )}
            </button>,
          ]}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Meal Plan Code <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-3 py-2 border ${
                    formErrors.code ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.code}
                  onChange={(e) =>
                    handleInputChange("code", e.target.value.toUpperCase())
                  }
                  disabled={isSubmitting}
                  placeholder="e.g., BB, MAP, AP"
                  maxLength={10}
                />
                {formErrors.code && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.code}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Short code for the meal plan (e.g., BB for Bed & Breakfast)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Meal Plan Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-3 py-2 border ${
                    formErrors.plan_name ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.plan_name}
                  onChange={(e) =>
                    handleInputChange("plan_name", e.target.value)
                  }
                  disabled={isSubmitting}
                  placeholder="e.g., Bed & Breakfast, Full Board"
                />
                {formErrors.plan_name && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.plan_name}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Price (₹) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  className={`w-full px-3 py-2 border ${
                    formErrors.meal_plan_price
                      ? "border-red-500"
                      : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.meal_plan_price}
                  onChange={(e) =>
                    handleInputChange("meal_plan_price", e.target.value)
                  }
                  disabled={isSubmitting}
                  placeholder="Enter price per person"
                />
                {formErrors.meal_plan_price && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.meal_plan_price}
                  </p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Price per person, per day
                </p>
              </div>
            </div>
          </form>
        </AdvancedModal>
      </div>
    </AdminLayout>
  );
}

export default MealPlanManage;
