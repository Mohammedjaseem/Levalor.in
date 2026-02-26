import { useState, useRef, useCallback } from "react";
import { Spin } from "antd";
import {
  Plus,
  Edit,
  AlertCircle,
  X,
  GripVertical,
  Upload,
  Eye,
} from "lucide-react";
import useCreate from "../../hooks/useCreate";
import useRead from "../../hooks/useRead";
import useUpdate from "../../hooks/useUpdate";
import AdminLayout from "../../components/layout/AdminLayout";
import {
  addRoomType,
  getAllRoomTypesUnderOrg,
  updateSingleRoomType,
} from "../../services/roomService";
import { getAllAmenities } from "../../services/amenityService";
import AdvancedTable from "../../components/elements/AdvancedTable";
import AdvancedModal from "../../components/elements/AdvancedModal";
import { AdvancedSearchSelect } from "../../components/elements/AdvancedSearchSelect";
import ImageViewerModal from "../../components/modal/ImageViewerModal";

function RoomTypeManage() {
  const [editData, setEditData] = useState(null);
  const [searchInput, setSearchInput] = useState("");
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedRoomType, setSelectedRoomType] = useState(null);
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [currentImages, setCurrentImages] = useState([]);
  const fileInputRef = useRef(null);

  // Custom form state
  const [formData, setFormData] = useState({
    name: "",
    max_guests: 2,
    bed_type: "",
    area: "",
    amenities_ids: [],
    description: "",
    pictures: [],
    image_order: [],
    existing_images: [],
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [draggedImage, setDraggedImage] = useState(null);

  const fetchRoomTypes = useCallback(() => {
    return getAllRoomTypesUnderOrg({ all: true });
  }, []);

  const fetchAmenities = useCallback(() => {
    return getAllAmenities({ all: false });
  }, []);

  const {
    data: roomTypes,
    setData: setRoomTypes,
    loading,
  } = useRead(fetchRoomTypes);

  const { data: amenities } = useRead(fetchAmenities);
  const { updateItem } = useUpdate(updateSingleRoomType, setRoomTypes);
  const { createItem } = useCreate(
    addRoomType,
    setRoomTypes,
    setIsModalVisible
  );

  const bedTypes = [
    { value: "Single", label: "Single" },
    { value: "Double", label: "Double" },
    { value: "Queen", label: "Queen" },
    { value: "King", label: "King" },
    { value: "Twin", label: "Twin" },
  ];

  const toggleActiveStatus = async (roomTypeId, currentStatus) => {
    try {
      await updateItem(roomTypeId, { is_active: !currentStatus });
    } catch (error) {
      console.error("Error toggling active status:", error);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Please enter a name";
    if (!formData.max_guests || formData.max_guests < 1)
      errors.max_guests = "Please enter valid number of guests";
    if (!formData.bed_type) errors.bed_type = "Please select a bed type";
    if (!formData.area || formData.area < 1)
      errors.area = "Please enter valid area";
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
        // For editing - create regular object payload
        const submitData = {
          name: formData.name,
          max_guests: formData.max_guests,
          bed_type: formData.bed_type,
          area: formData.area,
          description: formData.description,
          amenities_ids: formData.amenities_ids,
          // Handle existing images - remove deleted ones and update order
          existing_image_ids: formData.existing_images.map((img) => img.id),
          // Create image order array (existing + new)
          image_order: [
            ...formData.existing_images.map((img) => ({
              id: img.id,
              display_order: img.display_order,
            })),
            ...formData.pictures.map((file, index) => ({
              name: file.name,
              display_order: formData.existing_images.length + index + 1,
            })),
          ],
        };

        // Only append pictures if there are new ones
        if (formData.pictures.length > 0) {
          submitData.pictures = formData.pictures;
        }

        await updateItem(editData.id, submitData);
      } else {
        // For creating - use FormData as before
        const submitData = new FormData();

        // Append basic fields
        submitData.append("name", formData.name);
        submitData.append("max_guests", formData.max_guests);
        submitData.append("bed_type", formData.bed_type);
        submitData.append("area", formData.area);
        submitData.append("description", formData.description);

        // Append amenities
        formData.amenities_ids.forEach((amenityId) => {
          submitData.append("amenities_ids", amenityId);
        });

        // Append new images
        formData.pictures.forEach((file) => {
          submitData.append("pictures", file);
        });

        // Handle existing images - remove deleted ones and update order
        const existingImageIds = formData.existing_images.map((img) => img.id);
        submitData.append(
          "existing_image_ids",
          JSON.stringify(existingImageIds)
        );

        // Create image order array (existing + new)
        const allImages = [
          ...formData.existing_images.map((img) => ({
            id: img.id,
            display_order: img.display_order,
          })),
          ...formData.pictures.map((file, index) => ({
            name: file.name,
            display_order: formData.existing_images.length + index + 1,
          })),
        ];

        submitData.append("image_order", JSON.stringify(allImages));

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

  const showEditWindow = (roomTypeToEdit) => {
    setEditData(roomTypeToEdit);
    setFormData({
      name: roomTypeToEdit.name,
      max_guests: roomTypeToEdit.max_guests,
      bed_type: roomTypeToEdit.bed_type,
      area: roomTypeToEdit.area,
      amenities_ids:
        roomTypeToEdit.amenities?.map((amenity) => amenity.id) || [],
      description: roomTypeToEdit.description || "",
      pictures: [],
      image_order:
        roomTypeToEdit.images?.map((img) => ({
          id: img.id,
          name: img.picture.split("/").pop(),
          display_order: img.display_order,
        })) || [],
      existing_images: roomTypeToEdit.images || [],
    });
    showModal();
  };

  const showDetailModal = (roomType) => {
    setSelectedRoomType(roomType);
    setIsDetailModalVisible(true);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      max_guests: 2,
      bed_type: "",
      area: "",
      amenities_ids: [],
      description: "",
      pictures: [],
      image_order: [],
      existing_images: [],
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

  const handleFileSelect = (event) => {
    const files = Array.from(event.target.files);
    const newPictures = [...formData.pictures, ...files];

    setFormData((prev) => ({
      ...prev,
      pictures: newPictures,
    }));

    // Clear file input
    event.target.value = "";
  };

  const removeNewImage = (index) => {
    const newPictures = formData.pictures.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      pictures: newPictures,
    }));
  };

  const removeExistingImage = (imageId) => {
    const newExistingImages = formData.existing_images.filter(
      (img) => img.id !== imageId
    );
    setFormData((prev) => ({
      ...prev,
      existing_images: newExistingImages,
    }));
  };

  const handleDragStart = (e, index, type) => {
    setDraggedImage({ index, type });
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = (e, targetIndex, targetType) => {
    e.preventDefault();
    if (draggedImage === null) return;

    const { index: sourceIndex, type: sourceType } = draggedImage;

    if (sourceType === targetType) {
      // Reorder within same list
      if (sourceType === "existing") {
        const newExistingImages = [...formData.existing_images];
        const [movedImage] = newExistingImages.splice(sourceIndex, 1);
        newExistingImages.splice(targetIndex, 0, movedImage);

        // Update display order
        const updatedImages = newExistingImages.map((img, idx) => ({
          ...img,
          display_order: idx + 1,
        }));

        setFormData((prev) => ({
          ...prev,
          existing_images: updatedImages,
        }));
      } else {
        const newPictures = [...formData.pictures];
        const [movedImage] = newPictures.splice(sourceIndex, 1);
        newPictures.splice(targetIndex, 0, movedImage);
        setFormData((prev) => ({
          ...prev,
          pictures: newPictures,
        }));
      }
    }

    setDraggedImage(null);
  };

  const handleImageClick = (images, index = 0) => {
    setCurrentImages(images);
    setCurrentImageIndex(index);
    setIsImageViewerOpen(true);
  };

  const filteredData = roomTypes?.data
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
      Header: "Room Type Name",
      sortable: true,
      Cell: ({ value }) => (
        <span className="font-medium text-gray-800 dark:text-gray-200">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "max_guests",
      Header: "Max Guests",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-gray-700 dark:text-gray-300">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "bed_type",
      Header: "Bed Type",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-gray-700 dark:text-gray-300">
          {value || "--"}
        </span>
      ),
    },
    {
      accessor: "area",
      Header: "Area (sqft)",
      sortable: true,
      Cell: ({ value }) => (
        <span className="text-gray-700 dark:text-gray-300">
          {value ? `${value} sqft` : "--"}
        </span>
      ),
    },
    {
      accessor: "amenities",
      Header: "Amenities",
      sortable: false,
      Cell: ({ value }) => (
        <div className="flex flex-wrap gap-1">
          {value?.slice(0, 2).map((amenity) => (
            <span
              key={amenity.id}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full"
            >
              {amenity.name}
            </span>
          ))}
          {value?.length > 2 && (
            <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
              +{value.length - 2} more
            </span>
          )}
          {!value?.length && <span className="text-gray-400">--</span>}
        </div>
      ),
    },
    {
      accessor: "images",
      Header: "Images",
      sortable: false,
      Cell: ({ value }) => (
        <div className="flex gap-1">
          {value?.length > 0 ? (
            <div className="flex gap-1">
              {value.slice(0, 3).map((image, index) => (
                <div
                  key={image.id}
                  className="relative group cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleImageClick(value, index);
                  }}
                >
                  <img
                    src={image.picture}
                    alt={`Room image ${index + 1}`}
                    className="w-10 h-10 object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 flex items-center justify-center rounded-lg transition-all duration-200">
                    <Eye className="w-3 h-3 text-white opacity-0 group-hover:opacity-100" />
                  </div>
                </div>
              ))}
              {value.length > 3 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleImageClick(value);
                  }}
                  className="flex items-center justify-center w-10 h-10 bg-gray-100 hover:bg-gray-200 rounded-lg text-xs"
                >
                  +{value.length - 3}
                </button>
              )}
            </div>
          ) : (
            <span className="text-gray-400">None</span>
          )}
        </div>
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
          title="Room Types"
          description="Manage all room types in your system"
          searchPlaceholder="Search room types..."
          searchValue={searchInput}
          onSearch={handleSearch}
          onClearSearch={clearSearch}
          onAdd={showModal}
          onRowClick={showDetailModal}
          emptyState={
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-800 rounded-full flex items-center justify-center mb-6 shadow-inner">
                <AlertCircle className="w-10 h-10 text-blue-400 dark:text-gray-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No room types found
              </h3>
              <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Get started by adding a new room type to your system
              </p>
              <button
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg"
                onClick={showModal}
              >
                <Plus className="w-5 h-5" />
                Add New Room Type
              </button>
            </div>
          }
        />

        {/* Detail View Modal */}
        <AdvancedModal
          open={isDetailModalVisible}
          onClose={() => setIsDetailModalVisible(false)}
          title="Room Type Details"
          size="lg"
          hideFooter={true}
        >
          {selectedRoomType && (
            <div className="space-y-6">
              {/* Header with basic info */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                    {selectedRoomType.name}
                  </h2>
                  <div className="flex items-center gap-4 mt-2">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        selectedRoomType.is_active
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {selectedRoomType.is_active ? "Active" : "Inactive"}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-600 dark:text-gray-400">
                      {selectedRoomType.max_guests} guests
                    </span>
                  </div>
                </div>
              </div>

              {/* Images Grid */}
              {selectedRoomType.images?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                    Images
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedRoomType.images.map((image, index) => (
                      <div
                        key={image.id}
                        className="relative group cursor-pointer aspect-square"
                        onClick={() =>
                          handleImageClick(selectedRoomType.images, index)
                        }
                      >
                        <img
                          src={image.picture}
                          alt={`Room image ${index + 1}`}
                          className="w-full h-full object-cover rounded-lg border border-gray-200 dark:border-gray-600"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 flex items-center justify-center rounded-lg transition-all duration-200">
                          <Eye className="w-5 h-5 text-white opacity-0 group-hover:opacity-100" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Bed Type
                    </label>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {selectedRoomType.bed_type || "--"}
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Area
                    </label>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {selectedRoomType.area
                        ? `${selectedRoomType.area} sqft`
                        : "--"}
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">
                      Maximum Guests
                    </label>
                    <p className="text-gray-800 dark:text-white font-medium">
                      {selectedRoomType.max_guests || "--"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              {selectedRoomType.description && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">
                    Description
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {selectedRoomType.description}
                  </p>
                </div>
              )}

              {/* Amenities */}
              {selectedRoomType.amenities?.length > 0 && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-3">
                    Amenities
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedRoomType.amenities.map((amenity) => (
                      <span
                        key={amenity.id}
                        className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {amenity.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </AdvancedModal>

        {/* Add/Edit Room Type Modal */}
        <AdvancedModal
          open={isModalVisible}
          onClose={handleCancel}
          title={editData ? "Edit Room Type" : "Add New Room Type"}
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
                "Update Room Type"
              ) : (
                "Create Room Type"
              )}
            </button>,
          ]}
        >
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Room Type Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className={`w-full px-3 py-2 border ${
                    formErrors.name ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  disabled={isSubmitting}
                  placeholder="Enter room type name"
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Max Guests <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  className={`w-full px-3 py-2 border ${
                    formErrors.max_guests ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.max_guests}
                  onChange={(e) =>
                    handleInputChange("max_guests", parseInt(e.target.value))
                  }
                  disabled={isSubmitting}
                  placeholder="Enter maximum guests"
                />
                {formErrors.max_guests && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.max_guests}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Bed Type <span className="text-red-500">*</span>
                </label>
                <select
                  className={`w-full px-3 py-2 border ${
                    formErrors.bed_type ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.bed_type}
                  onChange={(e) =>
                    handleInputChange("bed_type", e.target.value)
                  }
                  disabled={isSubmitting}
                >
                  <option value="">Select bed type</option>
                  {bedTypes.map((bedType) => (
                    <option key={bedType.value} value={bedType.value}>
                      {bedType.label}
                    </option>
                  ))}
                </select>
                {formErrors.bed_type && (
                  <p className="mt-1 text-sm text-red-600">
                    {formErrors.bed_type}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Area (sqft) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  step="0.1"
                  className={`w-full px-3 py-2 border ${
                    formErrors.area ? "border-red-500" : "border-gray-300"
                  } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                  value={formData.area}
                  onChange={(e) =>
                    handleInputChange("area", parseFloat(e.target.value))
                  }
                  disabled={isSubmitting}
                  placeholder="Enter area in square feet"
                />
                {formErrors.area && (
                  <p className="mt-1 text-sm text-red-600">{formErrors.area}</p>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Amenities
              </label>
              <AdvancedSearchSelect
                placeholder="Search amenities..."
                options={
                  amenities?.data?.filter(
                    (amenity) => !formData.amenities_ids.includes(amenity.id)
                  ) || []
                }
                onSelect={(value) => {
                  // Add the selected amenity to the list only if not already selected
                  if (!formData.amenities_ids.includes(value.id)) {
                    const newAmenityIds = [...formData.amenities_ids, value.id];
                    handleInputChange("amenities_ids", newAmenityIds);
                  }
                }}
                selectedValue={null}
                displayKey="name"
                additionalInfoKeys={[]}
              />

              {/* Display selected amenities */}
              {formData.amenities_ids.length > 0 && (
                <div className="mt-3 space-y-2">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Selected Amenities:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {formData.amenities_ids.map((amenityId) => {
                      const amenity = amenities?.data?.find(
                        (a) => a.id === amenityId
                      );
                      if (!amenity) return null;

                      return (
                        <div
                          key={amenityId}
                          className="flex items-center gap-2 px-3 py-2 bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg"
                        >
                          <span className="text-sm text-blue-700 dark:text-blue-300">
                            {amenity.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              const newAmenityIds =
                                formData.amenities_ids.filter(
                                  (id) => id !== amenityId
                                );
                              handleInputChange("amenities_ids", newAmenityIds);
                            }}
                            className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                className={`w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-600 dark:text-white`}
                value={formData.description}
                onChange={(e) =>
                  handleInputChange("description", e.target.value)
                }
                disabled={isSubmitting}
                placeholder="Enter room type description"
                rows="3"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Images
              </label>

              {/* File Upload Area */}
              <div
                className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                  formErrors.pictures
                    ? "border-red-300 bg-red-50 dark:bg-red-900/20"
                    : "border-gray-300 dark:border-gray-600 hover:border-blue-400 bg-gray-50 dark:bg-gray-800"
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-8 h-8 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                  Click to upload images or drag and drop
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  Drag to reorder • No limit on number of images
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  disabled={isSubmitting}
                />
              </div>

              {formErrors.pictures && (
                <p className="mt-1 text-sm text-red-600">
                  {formErrors.pictures}
                </p>
              )}

              {/* Existing Images with Drag & Drop */}
              {formData.existing_images.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Existing Images (drag to reorder):
                  </p>
                  <div className="space-y-2">
                    {formData.existing_images.map((image, index) => (
                      <div
                        key={image.id}
                        draggable
                        onDragStart={(e) =>
                          handleDragStart(e, index, "existing")
                        }
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, index, "existing")}
                        className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-move hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <GripVertical className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium w-6">
                          {index + 1}
                        </span>
                        <img
                          src={image.picture}
                          alt={`Existing ${index + 1}`}
                          className="w-12 h-12 object-cover rounded border dark:border-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                            Existing Image {index + 1}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Display Order: {image.display_order}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeExistingImage(image.id)}
                          disabled={isSubmitting}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* New Images with Drag & Drop */}
              {formData.pictures.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    New Images (drag to reorder):
                  </p>
                  <div className="space-y-2">
                    {formData.pictures.map((file, index) => (
                      <div
                        key={index}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index, "new")}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, index, "new")}
                        className="flex items-center gap-3 p-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg cursor-move hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        <GripVertical className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                        <span className="text-sm text-gray-500 dark:text-gray-400 font-medium w-6">
                          {formData.existing_images.length + index + 1}
                        </span>
                        <img
                          src={URL.createObjectURL(file)}
                          alt={`Preview ${index + 1}`}
                          className="w-12 h-12 object-cover rounded border dark:border-gray-600"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeNewImage(index)}
                          disabled={isSubmitting}
                          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </form>
        </AdvancedModal>

        {/* Image Viewer Modal */}
        <ImageViewerModal
          open={isImageViewerOpen}
          onClose={() => setIsImageViewerOpen(false)}
          title="Room Images"
          images={currentImages}
          currentImageIndex={currentImageIndex}
          setCurrentImageIndex={setCurrentImageIndex}
        />
      </div>
    </AdminLayout>
  );
}

export default RoomTypeManage;
