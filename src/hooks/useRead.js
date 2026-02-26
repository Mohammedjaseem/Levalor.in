import { useEffect, useState, useRef, useCallback } from "react";
import toast from "react-hot-toast";

const useRead = (apiFunction, dependencies = []) => {
  const [data, setData] = useState({ data: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Use ref to track if component is mounted
  const isMountedRef = useRef(true);

  const fetchData = useCallback(async () => {
    if (!apiFunction) return;

    try {
      setLoading(true);
      setError(null);
      const response = await apiFunction();

      if (!isMountedRef.current) return;

      if (response?.data) {
        setData(response.data);
      } else {
        const errorMessage = response?.data?.message || "Failed to fetch data";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch (error) {
      if (!isMountedRef.current) return;
      const errorMessage =
        error.response?.data?.message || "Failed to fetch data";
      setError(errorMessage);
      toast.error(errorMessage);
      console.error("Fetch error:", error);
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, [apiFunction]);

  useEffect(() => {
    isMountedRef.current = true;

    // Initial fetch
    fetchData();

    return () => {
      isMountedRef.current = false;
    };
  }, [fetchData]);

  return { data, setData, loading, error, refetch: fetchData };
};

export default useRead;
