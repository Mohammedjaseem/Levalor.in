import { useState } from "react";
import { Spin } from "antd";
import { Plus, Edit, AlertCircle } from "lucide-react";
import useCreate from "../../hooks/useCreate";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  addAmenity,
  getAllAmenities,
  updateSingleAmenity,
  getAmenityTypes,
} from "../../services/amenityService";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";
import { AdvancedSearchSelect } from "../../components/elements/AdvancedSearchSelect";

function AmenityManage() {
  const [editData, setEditData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);

  // Custom form state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    amenity_type: null,
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    data: amenities,
    setData: setAmenities,
    loading,
  } = useRead(getAllAmenities);
  const { data: amenityTypes } = useRead(getAmenityTypes);
  const { updateItem } = useUpdate(updateSingleAmenity, setAmenities);
  const { createItem } = useCreate(addAmenity, setAmenities, setIsModalVisible);

  const toggleActiveStatus = async (amenityId, currentStatus) => {
    try {
      await updateItem(amenityId, { is_active: !currentStatus });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter a name";
    if (!formData.description.trim())
      errors.description = "Please enter a description";
    if (!formData.amenity_type)
      errors.amenity_type = "Please select an amenity type";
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
        ...formData,
        amenity_type: formData.amenity_type?.id || formData.amenity_type,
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

  const showEditWindow = (amenityToEdit) => {
    setEditData(amenityToEdit);
    setFormData({
      name: amenityToEdit.name,
      description: amenityToEdit.description,
      amenity_type:
        amenityToEdit.amenity_type_detail || amenityToEdit.amenity_type,
    });
    showModal();
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      amenity_type: null,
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

  const handleAmenityTypeSelect = (selectedAmenityType) => {
    handleInputChange("amenity_type", selectedAmenityType);
  };

  const filteredData = amenities?.data
    ?.filter((record) =>
      record?.name?.toLowerCase().includes(searchInput.toLowerCase() || "")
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

  const columns = [
    {
      accessor: "index",
      Header: "#",
      sortable: false,
      Cell: ({ row }) => <span className="text-gray-500">{row.index + 1}</span>,
    },
    {
      accessor: "name",
      Header: "Amenity Name",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "description",
      Header: "Description",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-gray-700 dark:text-gray-300">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "amenity_type_detail.name",
      Header: "Amenity Type",
      sortable: true,
      Cell: ({ row }) => (
        <span className="text-gray-700 dark:text-gray-300">
          {row.amenity_type_detail?.name || "--"}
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
            onClick={() => {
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
          title="Amenities"
          description="Manage all amenities in your system"
          searchPlaceholder="Search amenities..."
          searchValue={searchInput}
          onSearch={handleSearch}
          onClearSearch={clearSearch}
          onAdd={showModal}
          emptyState={
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <AlertCircle className="w-10 h-10 text-blue-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No amenities found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Get started by adding a new amenity to your system
              </p>
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                onClick={showModal}
              >
                <Plus className="w-5 h-5" />
                Add New Amenity
              </button>
            </div>
          }
        />

        <AdvancedModal
          open={isModalVisible}
          onClose={handleCancel}
          title={editData ? "Edit Amenity" : "Add New Amenity"}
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
                "Update Amenity"
              ) : (
                "Create Amenity"
              )}
            </button>,
          ]}
        >
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Amenity Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className={`w-full px-3 py-2 border ${
                  formErrors.name ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                disabled={isSubmitting}
                placeholder="Enter amenity name"
              />
              {formErrors.name && (
                <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                className={`w-full px-3 py-2 border ${
                  formErrors.description ? "border-red-500" : "border-gray-300"
                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                disabled={isSubmitting}
                placeholder="Enter amenity description"
                rows="3"
              />
              {formErrors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.description}
                </p>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Amenity Type <span className="text-red-500">*</span>
              </label>
              <AdvancedSearchSelect
                label=""
                required={true}
                options={amenityTypes?.data || []}
                onSelect={handleAmenityTypeSelect}
                selectedValue={formData.amenity_type}
                placeholder="Select amenity type"
                noResultsMessage="No amenity types found"
                displayKey="name"
                disabled={isSubmitting}
                showClearButton={true}
                showProfilePictures={false}
                className="w-full"
                borderColor={
                  formErrors.amenity_type ? "border-red-500" : "border-gray-300"
                }
              />
              {formErrors.amenity_type && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.amenity_type}
                </p>
              )}
            </div>
          </form>
        </AdvancedModal>
      </div>
    </AdminLayout>
  );
}

export default AmenityManage;
