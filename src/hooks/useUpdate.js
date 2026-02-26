import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { hideLoading, showLoading } from "../features/design/alertSlice";

const useUpdate = (apiFunction, setData, setIsModalVisible) => {
  const dispatch = useDispatch();

  const showSuccessAlert = (message) => {
    Swal.fire({
      icon: "success",
      title: "Success!",
      text: message,
      timer: 2000,
      showConfirmButton: false,
      timerProgressBar: true,
    });
  };

  const showErrorAlert = (message) => {
    Swal.fire({
      icon: "error",
      title: "Error!",
      text: message,
      confirmButtonColor: "#3085d6",
    });
  };

  const showMultipleErrors = (errorMessages) => {
    let errorText = "";
    errorMessages.forEach((message, index) => {
      errorText += `${index + 1}. ${message}\n`;
    });

    Swal.fire({
      icon: "error",
      title: "Validation Errors",
      html: `<div style="text-align: left; white-space: pre-line;">${errorText}</div>`,
      confirmButtonColor: "#3085d6",
    });
  };

  const updateItem = async (id, formData) => {
    try {
      dispatch(showLoading());
      const response = await apiFunction({ id, ...formData });

      // Check for successful response structure
      if (response?.data?.success === true) {
        setData((prev) => ({
          ...prev,
          data: prev.data.map((item) =>
            item.id === id
              ? { ...item, ...formData, ...response.data.data }
              : item
          ),
        }));
        showSuccessAlert(response.data.message || "Item updated successfully");
        if (setIsModalVisible) setIsModalVisible(false);
        return true; // Return success status
      } else {
        // Handle API response that indicates failure
        const errorMsg = response?.data?.message || "Failed to update item";

        // Handle object-based error messages
        if (typeof errorMsg === "object") {
          const allErrorMessages = [];
          Object.values(errorMsg).forEach((errorMessages) => {
            errorMessages.forEach((message) => allErrorMessages.push(message));
          });
          showMultipleErrors(allErrorMessages);
        } else {
          showErrorAlert(errorMsg);
        }
        return false; // Return failure status
      }
    } catch (error) {
      // Handle network errors or unexpected errors
      if (error.response) {
        if (error.response.data && error.response.data.message) {
          if (typeof error.response.data.message === "object") {
            const allErrorMessages = [];
            Object.values(error.response.data.message).forEach((messages) => {
              messages.forEach((message) => allErrorMessages.push(message));
            });
            showMultipleErrors(allErrorMessages);
          } else {
            showErrorAlert(error.response.data.message);
          }
        } else {
          showErrorAlert(error.response.statusText || "Request failed");
        }
      } else {
        showErrorAlert(error.message || "Something went wrong");
      }
      console.error("Update error:", error);
      return false; // Return failure status
    } finally {
      dispatch(hideLoading());
    }
  };

  return { updateItem };
};

export default useUpdate;
