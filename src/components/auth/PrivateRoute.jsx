import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { userActions } from "../../features/auth/userSlice";
import { hideLoading, showLoading } from "../../features/design/alertSlice";
import { userPath } from "../../routes/routeConfig";
import { getUser } from "../../services/profileService";

function PrivateRoute({ role }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
          if (response.data) {
            dispatch(userActions.userLogin());
          } else {
            dispatch(userActions.userLogout());
          }
          setAuth(response.data);
        }
      } catch (error) {
        setAuth(false);
        console.error(error);
        dispatch(hideLoading());
      } finally {
        dispatch(hideLoading());
      }
    };
    fetchData();
  }, [role, dispatch, navigate]);

  if (auth === null) {
    return null; // Just return null or a loading spinner component
  }

  return auth ? <Outlet /> : <Navigate to={userPath.login} />;
}

PrivateRoute.propTypes = {
  role: PropTypes.node.isRequired,
};

export default PrivateRoute;
