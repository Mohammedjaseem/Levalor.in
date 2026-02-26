import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import {
  staffProfile,
  listDepartments,
  listDesignations,
} from "../../services/profileService";
import toast from "react-hot-toast";
import { Avatar } from "@mui/material";
import { selectIsDarkTheme } from "../../features/design/themeSlice";
import { useSelector } from "react-redux";
import { imageCompressor } from "../../utils/imageCompressor";
import organization from "../../constants/organizations";

const StaffProfile = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [imageError, setImageError] = useState(null);
  const [selectedPicture, setSelectedPicture] = useState(null);
  const [departmentLoading, setDepartmentLoading] = useState(false);
  const [designationLoading, setDesignationLoading] = useState(false);
  const [departments, setDepartments] = useState([]);
  const [departmentId, setDepartmentId] = useState(null);
  const [designations, setDesignations] = useState([]);
  const isDarkTheme = useSelector(selectIsDarkTheme);

  const regexPatterns = {
    MobileNumber: {
      numeric: /^[0-9]*$/,
      message: "Only numeric values are allowed",
    },
  };

  function getCurrentDate() {
    const today = new Date();
    const year = today.getFullYear();
    let month = today.getMonth() + 1;
    let day = today.getDate();

    // Pad single-digit month and day with a leading zero
    month = month < 10 ? `0${month}` : month;
    day = day < 10 ? `0${day}` : day;

    return `${year}-${month}-${day}`;
  }

  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      is_teaching_staff: false, // Default to false
    },
  });

  useEffect(() => {
    const fetchDepartment = async () => {
      try {
        setDepartmentLoading(true);
        const response = await listDepartments(organization?.LHE);
        setDepartments(response.data);
      } catch (error) {
        console.log(error);
      } finally {
        setDepartmentLoading(false);
      }
    };
    fetchDepartment();
  }, [organization?.org_id]);

  useEffect(() => {
    const fetchDesignation = async () => {
      try {
        setDesignationLoading(true);
        if (departmentId) {
          const response = await listDesignations(departmentId);
          setDesignations(response.data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setDesignationLoading(false);
      }
    };
    fetchDesignation();
  }, [departmentId]);

  const onSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      const formData = new FormData();
      let compressedFile;

      if (selectedPicture) {
        if (selectedPicture?.size > 1024 * 1024) {
          compressedFile = await imageCompressor(selectedPicture);
        } else {
          compressedFile = selectedPicture;
        }
        formData.append("picture", compressedFile);
      }

      for (const key in data) {
        if (key === "is_teaching_staff") {
          // Convert to boolean explicitly
          formData.append(key, data[key] === "true" || data[key] === true);
        } else {
          formData.append(key, data[key]);
        }
      }

      const response = await staffProfile(formData);

      if (!response.data.error) {
        navigate("/", { replace: true });
        toast.success("Profile created successfully");
      }
    } catch (error) {
      console.error("Error creating staff profile:", error);
      if (error.response?.data?.picture) {
        setError(error.response.data.picture[0]);
      } else if (error.response?.data?.user) {
        setError(error.response.data.user[0]);
      } else {
        setError(error.message || "Something went wrong");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`w-full max-w-4xl rounded-xl shadow-lg p-6 ${
          isDarkTheme ? "bg-gray-800" : "bg-white"
        }`}
      >
        <div className="text-center mb-8">
          <motion.h2
            className={`text-3xl font-bold mb-2 ${
              isDarkTheme ? "text-white" : "text-gray-800"
            }`}
          >
            Staff Profile
          </motion.h2>
          <p className={`${isDarkTheme ? "text-gray-400" : "text-gray-600"}`}>
            Complete your profile information
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Profile Picture */}
              <div className="flex flex-col items-center">
                <label htmlFor="picture" className="cursor-pointer group">
                  <Avatar
                    alt="Profile picture"
                    src={
                      selectedPicture
                        ? URL.createObjectURL(selectedPicture)
                        : ""
                    }
                    sx={{ width: 120, height: 120 }}
                    className={`transition-all duration-300 ${
                      selectedPicture
                        ? "ring-2 ring-blue-500"
                        : "group-hover:ring-2 group-hover:ring-blue-300"
                    }`}
                  />
                  <p
                    className={`mt-2 text-sm ${
                      isDarkTheme ? "text-gray-400" : "text-gray-600"
                    } ${selectedPicture ? "hidden" : "block"}`}
                  >
                    Click to upload profile image
                  </p>
                </label>
                <input
                  {...register("picture", {
                    required: "Profile picture is required",
                    onChange: (e) => {
                      const file = e.target.files[0];
                      setImageError(null);
                      setSelectedPicture(file);
                    },
                    validate: {
                      validFormat: (file) => {
                        const validFormats = ["image/jpeg"];
                        return (
                          validFormats.includes(file[0]?.type) ||
                          "Only JPEG/PNG files are allowed"
                        );
                      },
                    },
                  })}
                  type="file"
                  id="picture"
                  name="picture"
                  className="hidden"
                  accept="image/jpeg"
                />
                {errors.picture && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.picture.message}
                  </p>
                )}
                {imageError && (
                  <p className="text-red-500 text-sm mt-1">{imageError}</p>
                )}
              </div>

              {/* Full Name */}
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  placeholder=" "
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.name
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer`}
                  {...register("name", {
                    required: "Full name is required",
                  })}
                />
                <label
                  htmlFor="name"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("name")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Full Name
                </label>
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              {/* Date of Birth */}
              <div className="relative">
                <input
                  id="dob"
                  type="text"
                  placeholder=" "
                  max={getCurrentDate()}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.dob
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer`}
                  {...register("dob", {
                    required: "Date of birth is required",
                  })}
                  onFocus={(e) => (e.target.type = "date")}
                />
                <label
                  htmlFor="dob"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("dob")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Date of Birth
                </label>
                {errors.dob && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.dob.message}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="relative">
                <select
                  id="gender"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.gender
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer appearance-none`}
                  {...register("gender", {
                    required: "Gender is required",
                  })}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select gender
                  </option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
                {/* <label
                  htmlFor="gender"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("gender")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Gender
                </label> */}
                {errors.gender && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.gender.message}
                  </p>
                )}
              </div>

              {/* Phone Number */}
              <div className="relative">
                <input
                  id="mobile"
                  type="number"
                  placeholder=" "
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.mobile
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer`}
                  {...register("mobile", {
                    required: "Phone number is required",
                    pattern: {
                      value: regexPatterns.MobileNumber.numeric,
                      message: regexPatterns.MobileNumber.message,
                    },
                    minLength: {
                      value: 10,
                      message: "Must be 10 digits",
                    },
                    maxLength: {
                      value: 10,
                      message: "Must be 10 digits",
                    },
                  })}
                />
                <label
                  htmlFor="mobile"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("mobile")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Phone Number
                </label>
                {errors.mobile && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.mobile.message}
                  </p>
                )}
              </div>

              {/* Blood Group */}
              <div className="relative">
                <select
                  id="blood_group"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.blood_group
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer appearance-none`}
                  {...register("blood_group", {
                    required: "Blood group is required",
                  })}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select blood group
                  </option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
                {/* <label
                  htmlFor="blood_group"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("blood_group")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Blood Group
                </label> */}
                {errors.blood_group && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.blood_group.message}
                  </p>
                )}
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Emergency Contact */}
              <div className="relative">
                <input
                  id="emergency_contact"
                  type="number"
                  placeholder=" "
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.emergency_contact
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer`}
                  {...register("emergency_contact", {
                    required: "Emergency contact is required",
                    pattern: {
                      value: regexPatterns.MobileNumber.numeric,
                      message: regexPatterns.MobileNumber.message,
                    },
                    minLength: {
                      value: 10,
                      message: "Must be 10 digits",
                    },
                    maxLength: {
                      value: 10,
                      message: "Must be 10 digits",
                    },
                    validate: {
                      sameContact: (value) => {
                        const mobileValue = watch("mobile");
                        return (
                          value !== mobileValue ||
                          "Cannot be same as phone number"
                        );
                      },
                    },
                  })}
                />
                <label
                  htmlFor="emergency_contact"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("emergency_contact")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Emergency Contact
                </label>
                {errors.emergency_contact && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.emergency_contact.message}
                  </p>
                )}
              </div>

              {/* Department */}
              <div className="relative">
                <select
                  id="department"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.department
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer appearance-none`}
                  {...register("department", {
                    required: "Department is required",
                    onChange: (e) => setDepartmentId(e.target.value),
                  })}
                  defaultValue=""
                >
                  {departmentLoading ? (
                    <option disabled>Loading departments...</option>
                  ) : (
                    <>
                      <option value="" disabled>
                        Select department
                      </option>
                      {departments.map((dep) => (
                        <option key={dep.id} value={dep.id}>
                          {dep.name}
                        </option>
                      ))}
                    </>
                  )}
                </select>
                {/* <label
                  htmlFor="department"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("department")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Department
                </label> */}
                {errors.department && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.department.message}
                  </p>
                )}
              </div>

              {/* Designation */}
              <div className="relative">
                <select
                  id="designation"
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.designation
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer appearance-none`}
                  {...register("designation", {
                    required: "Designation is required",
                  })}
                  defaultValue=""
                >
                  {designationLoading ? (
                    <option disabled>Loading designations...</option>
                  ) : (
                    <>
                      <option value="" disabled>
                        {designations.length === 0
                          ? "No designations available"
                          : "Select designation"}
                      </option>
                      {designations.map((des) => (
                        <option key={des.id} value={des.id}>
                          {des.designation}
                        </option>
                      ))}
                    </>
                  )}
                </select>
                {/* <label
                  htmlFor="designation"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("designation")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Designation
                </label> */}
                {errors.designation && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.designation.message}
                  </p>
                )}
              </div>

              {/* Staff Type */}
              {/* <div className="space-y-2">
                <p
                  className={`text-sm ${
                    isDarkTheme ? "text-gray-400" : "text-gray-600"
                  }`}
                >
                  Staff Type
                </p>
                <div className="flex items-center space-x-6">
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      className={`form-radio h-4 w-4 ${
                        isDarkTheme
                          ? "text-blue-400 border-gray-600"
                          : "text-blue-600 border-gray-300"
                      }`}
                      value="true"
                      {...register("is_teaching_staff", {
                        required: "Staff type is required",
                      })}
                    />
                    <span
                      className={`ml-2 ${
                        isDarkTheme ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Teaching Staff
                    </span>
                  </label>
                  <label className="inline-flex items-center">
                    <input
                      type="radio"
                      className={`form-radio h-4 w-4 ${
                        isDarkTheme
                          ? "text-blue-400 border-gray-600"
                          : "text-blue-600 border-gray-300"
                      }`}
                      value="false"
                      {...register("is_teaching_staff", {
                        required: "Staff type is required",
                      })}
                    />
                    <span
                      className={`ml-2 ${
                        isDarkTheme ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      Non-Teaching Staff
                    </span>
                  </label>
                </div>
                {errors.is_teaching_staff && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.is_teaching_staff.message}
                  </p>
                )}
              </div> */}

              {/* Address */}
              <div className="relative">
                <textarea
                  id="address"
                  rows={4}
                  placeholder=" "
                  className={`w-full px-4 py-3 rounded-lg border ${
                    errors.address
                      ? "border-red-500"
                      : isDarkTheme
                      ? "border-gray-700 bg-gray-700 text-white focus:border-blue-500"
                      : "border-gray-300 bg-white focus:border-blue-400"
                  } focus:outline-none focus:ring-2 ${
                    isDarkTheme
                      ? "focus:ring-blue-500/30"
                      : "focus:ring-blue-400/30"
                  } transition-all peer resize-none`}
                  {...register("address", {
                    required: "Address is required",
                  })}
                />
                <label
                  htmlFor="address"
                  className={`absolute left-3 top-3 px-1 transition-all duration-200 pointer-events-none ${
                    watch("address")
                      ? `text-xs -translate-y-5 ${
                          isDarkTheme
                            ? "bg-gray-800 text-blue-400"
                            : "bg-white text-blue-500"
                        }`
                      : `${
                          isDarkTheme
                            ? "text-gray-400 peer-focus:text-blue-400"
                            : "text-gray-500 peer-focus:text-blue-500"
                        } peer-focus:text-xs peer-focus:-translate-y-5 ${
                          isDarkTheme
                            ? "peer-focus:bg-gray-800"
                            : "peer-focus:bg-white"
                        }`
                  }`}
                >
                  Address
                </label>
                {errors.address && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.address.message}
                  </p>
                )}
              </div>
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center text-red-500 text-sm"
            >
              {error}
            </motion.div>
          )}

          <div className="pt-4">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 ${
                isDarkTheme
                  ? "focus:ring-offset-gray-800"
                  : "focus:ring-offset-white"
              } transition-all shadow-lg relative`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Creating Profile...
                </div>
              ) : (
                "Create Profile"
              )}
            </motion.button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default StaffProfile;
