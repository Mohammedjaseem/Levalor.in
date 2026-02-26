import { useDispatch } from "react-redux";
import toast from "react-hot-toast";
import { hideLoading, showLoading } from "../features/design/alertSlice";

const useDelete = (apiFunction, setData) => {
  const dispatch = useDispatch();

  const deleteItem = async (id) => {
    try {
      dispatch(showLoading());
      const response = await apiFunction({ id });

      if (response.data?.status) {
        setData((prev) => ({
          ...prev,
          results: {
            ...prev.results,
            data: prev.results.data.filter((item) => item.id !== id),
          },
        }));
        toast.success(response.data.message || "Item deleted successfully");
        return true; // Return success status
      } else {
        toast.error(response.data?.message || "Failed to delete item");
        return false;
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error(
        error.response?.data?.message || error.message || "Something went wrong"
      );
      return false;
    } finally {
      dispatch(hideLoading());
    }
  };

  return { deleteItem };
};

export default useDelete;
