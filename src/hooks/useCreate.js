import { useDispatch } from "react-redux";
import Swal from "sweetalert2";
import { hideLoading, showLoading } from "../features/design/alertSlice";

const useCreate = (apiFunction, setData, setIsModalVisible, refetch = null) => {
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

  const createItem = async (formData) => {
    try {
      dispatch(showLoading());
      const response = await apiFunction(formData);

      if (response.data.success) {
        // Check if API returned the created item data
        if (response.data.data) {
          // Handle different data structures
          setData((prev) => {
            // If prev.data is an array (like in list views)
            if (Array.isArray(prev.data)) {
              return {
                ...prev,
                data: [...prev.data, response.data.data],
              };
            }
            // If prev.data is an object (like in detail views)
            else if (prev.data && typeof prev.data === "object") {
              return {
                ...prev,
                data: {
                  ...prev.data,
                  // For booking details, update payment info
                  ...(formData.amount && {
                    balance_amount:
                      prev.data.balance_amount - parseFloat(formData.amount),
                    amount_paid:
                      prev.data.amount_paid + parseFloat(formData.amount),
                    payment_status:
                      prev.data.balance_amount - parseFloat(formData.amount) <=
                      0
                        ? "paid"
                        : "partial",
                  }),
                  // Add to payments array if it exists
                  ...(prev.data.payments && {
                    payments: [...prev.data.payments, response.data.data],
                  }),
                },
              };
            }
            // Fallback
            return prev;
          });
        } else if (refetch) {
          // If API doesn't return created data, refetch the list
          await refetch();
        }

        showSuccessAlert(response.data.message || "Item created successfully");
        if (setIsModalVisible) {
          setIsModalVisible(false);
        }
      } else {
        // Error case (like duplicate state)
        if (
          response.data.message &&
          typeof response.data.message === "object"
        ) {
          // Handle field-specific errors
          const allErrorMessages = [];
          Object.values(response.data.message).forEach((errorMessages) => {
            errorMessages.forEach((message) => allErrorMessages.push(message));
          });
          showMultipleErrors(allErrorMessages);
        } else {
          showErrorAlert(response.data.message || "Failed to create item");
        }
      }
    } catch (error) {
      // Network or server errors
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
      console.error("Creation error:", error);
    } finally {
      dispatch(hideLoading());
    }
  };

  return { createItem };
};

export default useCreate;
