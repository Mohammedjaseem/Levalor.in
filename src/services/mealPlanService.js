import { userAxiosInstance } from "../api/axiosInstance";
import organization from "../constants/organizations";

//? ============================================= Meal Plan =============================================

export const addMealPlan = (values) => {
  // values = {
  //            "code": "BBC",
  //            "plan_name": "Breakfast Only",
  //            "meal_plan_price": "250",
  //        };
  return userAxiosInstance.post(
    "/api/pms/room-management/meal-plan/?org_id=15",
    values
  );
};

export const getAllMealPlans = (params = {}) => {
  const defaultParams = { org_id: organization.LHE };
  const queryParams = { ...defaultParams, ...params };
  // {
  //     "success": true,
  //     "data": [
  //         {
  //             "id": 4,
  //             "org": 15,
  //             "code": "BBC",
  //             "plan_name": "Breakfast Only",
  //             "meal_plan_price": "250.00",
  //             "added_on": "2025-10-20T16:46:17.495924+05:30",
  //             "updated_on": "2025-10-20T16:46:17.495924+05:30",
  //             "is_active": true
  //         },
  //         {
  //             "id": 1,
  //             "org": 15,
  //             "code": "BB",
  //             "plan_name": "Breakfast Only",
  //             "meal_plan_price": "250.00",
  //             "added_on": "2025-10-20T16:39:37.359190+05:30",
  //             "updated_on": "2025-10-20T16:51:03.976980+05:30",
  //             "is_active": true
  //         }
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/meal-plan/", {
    params: queryParams,
  });
};

export const updateMealPlan = ({ id, ...values }) => {
  // values = {
  //            "code": "BBC",
  //            "plan_name": "Breakfast Only",
  //            "meal_plan_price": "250",
  //            "is_active": true,
  //        };
  return userAxiosInstance.patch(
    `/api/pms/room-management/meal-plan/${id}/`,
    values
  );
};
