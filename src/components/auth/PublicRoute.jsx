import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { hideLoading, showLoading } from "../../features/design/alertSlice";
import { getUser } from "../../services/profileService";

function PublicRoute({ role, route }) {
  const dispatch = useDispatch();
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(showLoading()); // Move showLoading here
        if (role === "admin") {
          const response = await getUser();
          setAuth(response.data);
        } else if (role === "user") {
          const response = await getUser();
          setAuth(response.data);
        }
      } catch (error) {
        setAuth(false);
        console.error(error);
      } finally {
        dispatch(hideLoading());
      }
    };
    fetchData();
  }, [role, dispatch]);

  if (auth === null) {
    return null; // Just return null or a loading spinner component
  }

  return auth ? <Navigate to={route} /> : <Outlet />;
}

PublicRoute.propTypes = {
  role: PropTypes.node.isRequired,
  route: PropTypes.node.isRequired,
};

export default PublicRoute;
