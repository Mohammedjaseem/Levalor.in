import React, { useState, useRef } from "react";
import { useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { Edit, ArrowLeft } from "lucide-react";
import { Avatar } from "@mui/material";
import AdminLayout from "../../components/layout/AdminLayout";
import ImageCropper from "../../components/helper/ImageCropper";
import { updateProfile } from "../../services/profileService";
import { adminPath } from "../../routes/routeConfig";

const ProfileEdit = () => {
  const user = useSelector((state) => state?.user?.user);
  const workerType = user?.pos_worker_type;
  const [loading, setLoading] = useState(false);
  const [selectedPicture, setSelectedPicture] = useState(null);
  const [imageAfterCrop, setImageAfterCrop] = useState("");
  const imageRef = useRef();
  const navigate = useNavigate();

  const { handleSubmit } = useForm();

  // Get user type display information
  const getUserTypeInfo = () => {
    switch (workerType) {
      case "manager":
        return {
          title: "Edit Manager Profile",
          icon: <Edit className="w-5 h-5" />,
          color:
            "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
          borderColor: "border-purple-300 dark:border-purple-700",
        };
      case "worker":
        return {
          title: "Edit Technician Profile",
          icon: <Edit className="w-5 h-5" />,
          color:
            "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
          borderColor: "border-blue-300 dark:border-blue-700",
        };
      case "spare":
        return {
          title: "Edit Spare Unit Profile",
          icon: <Edit className="w-5 h-5" />,
          color:
            "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
          borderColor: "border-green-300 dark:border-green-700",
        };
      default:
        return {
          title: "Edit User Profile",
          icon: <Edit className="w-5 h-5" />,
          color:
            "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200",
          borderColor: "border-gray-300 dark:border-gray-600",
        };
    }
  };

  const userTypeInfo = getUserTypeInfo();

  const handleChangePicture = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = function (e) {
        setSelectedPicture(reader.result);
      };
    }
  };

  const onCropDone = (imgCroppedArea) => {
    const canvasEle = document.createElement("canvas");
    canvasEle.width = imgCroppedArea.width;
    canvasEle.height = imgCroppedArea.height;

    const context = canvasEle.getContext("2d");

    let imageObj1 = new Image();
    imageObj1.src = selectedPicture;
    imageObj1.onload = function () {
      context.drawImage(
        imageObj1,
        imgCroppedArea.x,
        imgCroppedArea.y,
        imgCroppedArea.width,
        imgCroppedArea.height,
        0,
        0,
        imgCroppedArea.width,
        imgCroppedArea.height
      );

      const dataURL = canvasEle.toDataURL("image/jpeg");
      setImageAfterCrop(dataURL);
      setSelectedPicture(null);
    };
  };

  const onCropCancel = () => {
    setSelectedPicture(null);
  };

  const dataURItoFile = (dataURI, fileName) => {
    const byteString = atob(dataURI.split(",")[1]);
    const ab = new ArrayBuffer(byteString.length);
    const ia = new Uint8Array(ab);

    for (let i = 0; i < byteString.length; i++) {
      ia[i] = byteString.charCodeAt(i);
    }

    return new File([ab], fileName, { type: "image/jpeg" });
  };

  const onSubmit = async () => {
    if (!imageAfterCrop) {
      toast.error("Please select and crop an image first");
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      const fileName = `profile_${Date.now()}.jpg`;
      const file = dataURItoFile(imageAfterCrop, fileName);
      formData.append("picture", file);

      const response = await updateProfile(formData);

      if (!response?.error) {
        toast.success("Profile picture updated successfully!");
        navigate(adminPath.profile, { replace: true });
      }
    } catch (error) {
      console.error("Error updating profile picture:", error);
      toast.error("Failed to update profile picture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                  {userTypeInfo?.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Update your profile picture
                </p>
              </div>
            </div>
          </div>

          {/* Profile Edit Card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="p-6">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="flex flex-col items-center">
                  {/* Image Upload Section */}
                  <div className="mb-8">
                    {selectedPicture ? (
                      <ImageCropper
                        selectedPicture={selectedPicture}
                        onCropDone={onCropDone}
                        onCropCancel={onCropCancel}
                      />
                    ) : (
                      <>
                        <label
                          htmlFor="picture"
                          className="cursor-pointer group relative"
                        >
                          <div className="relative">
                            <Avatar
                              alt="profile"
                              src={
                                imageAfterCrop || user?.profile_data?.picture
                              }
                              sx={{ width: "150px", height: "150px" }}
                              className={`object-cover ${
                                imageAfterCrop ? "border-2 border-blue-500" : ""
                              }`}
                            />
                            <div className="absolute inset-0 bg-black/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                              <Edit className="text-white w-6 h-6" />
                            </div>
                          </div>
                        </label>

                        <input
                          type="file"
                          id="picture"
                          name="picture"
                          onChange={handleChangePicture}
                          ref={imageRef}
                          className="hidden"
                          accept="image/*"
                        />
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-2">
                          Click on the image to change
                        </p>
                      </>
                    )}
                  </div>

                  {/* Read-only User Info */}
                  <div className="w-full max-w-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Full Name
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white">
                          {user?.profile_data?.name}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Email
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white">
                          {user?.email || "N/A"}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Mobile Number
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white">
                          {user?.profile_data?.mobile}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Designation
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white">
                          {user?.designation}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Department
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white">
                          {user?.department}
                        </p>
                      </div>
                    </div>

                    <div>
                      <label className="block text-gray-500 dark:text-gray-400 text-sm mb-1">
                        Worker Type
                      </label>
                      <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                        <p className="text-gray-800 dark:text-white capitalize">
                          {workerType}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="mt-8 w-full max-w-2xl flex justify-end">
                    <button
                      type="submit"
                      disabled={!imageAfterCrop || loading}
                      className={`px-6 py-2 rounded-lg font-medium ${
                        imageAfterCrop
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white"
                          : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                      } transition-colors duration-200`}
                    >
                      {loading ? "Updating..." : "Update Profile Picture"}
                    </button>
                  </div>

                  <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
                    <p>Only the profile picture can be updated here.</p>
                    <p>For other changes, please contact your administrator.</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default ProfileEdit;
