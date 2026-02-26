import { userAxiosInstance } from "../api/axiosInstance";
import organization from "../constants/organizations";

//? ============================================= Profile =============================================

export const getUser = () => {
  return userAxiosInstance.get("/custom_users/api/user_retrive/");
};

export const updateProfile = (values) => {
  return userAxiosInstance.put("/custom_users/api/update-profile/", values);
};

export const staffList = () => {
  return userAxiosInstance.get(
    "/requirement/api/staff_list_under_org/?all_staff=true"
  );
};

export const staffListToVerify = () => {
  // {
  //     "success": true,
  //     "organization": "Le'valor Hotel Edappal",
  //     "total_staff": 4,
  //     "staff_profiles": [
  //         {
  //             "staff_id": 685,
  //             "user_id": 2365,
  //             "name": "Musthafa Anwar",
  //             "email": "anwar@edentu.com",
  //             "address": "Kolappuram",
  //             "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/users/picture/d99adf36-f236-4e6f-8884-0da0d59e3921.jpeg",
  //             "department": "Connect Tech Team",
  //             "designation": "Back-end Developer",
  //             "mobile": "9567978464",
  //             "emergency_contact": "6238864921",
  //             "is_active": true,
  //             "is_resigned": false,
  //             "is_verified_hotel_staff": false,
  //             "is_hotel_admin": true,
  //             "created_at": "2024-12-26 07:30:21",
  //             "updated_at": "2025-10-24 09:31:44"
  //         },
  //         {
  //             "staff_id": 903,
  //             "user_id": 3060,
  //             "name": "Le'valor Test",
  //             "email": "anwarmusthafa99@gmail.com",
  //             "address": "lerum",
  //             "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/users/picture/20990f7d-a3c0-4d8f-bea4-f7ccf865b7e0.jpeg",
  //             "department": "Support",
  //             "designation": "Technical Support Engineer",
  //             "mobile": "9696969696",
  //             "emergency_contact": "9696969688",
  //             "is_active": false,
  //             "is_resigned": true,
  //             "is_verified_hotel_staff": false,
  //             "is_hotel_admin": false,
  //             "created_at": "2025-10-24 05:09:02",
  //             "updated_at": "2025-10-24 09:43:03"
  //         },
  //         {
  //             "staff_id": 902,
  //             "user_id": 3061,
  //             "name": "Test Account",
  //             "email": "test@test.com",
  //             "address": "Lorem",
  //             "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/users/picture/3d428b65-8aa0-412a-895b-9269ce6c4825.jpeg",
  //             "department": "Hotel Test Dept",
  //             "designation": "Hotel Test Desi",
  //             "mobile": "9637418526",
  //             "emergency_contact": "7418529634",
  //             "is_active": true,
  //             "is_resigned": false,
  //             "is_verified_hotel_staff": false,
  //             "is_hotel_admin": false,
  //             "created_at": "2025-10-24 05:07:53",
  //             "updated_at": "2025-10-24 05:07:53"
  //         },
  //         {
  //             "staff_id": 904,
  //             "user_id": 3062,
  //             "name": "Reception Test",
  //             "email": "reception@test.com",
  //             "address": "Test",
  //             "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/users/picture/7f88913b-3f01-417f-8e8d-79ee76250b6c.jpeg",
  //             "department": "Hotel Test Dept",
  //             "designation": "Hotel Test Desi",
  //             "mobile": "9637418526",
  //             "emergency_contact": "7418529637",
  //             "is_active": true,
  //             "is_resigned": false,
  //             "is_verified_hotel_staff": false,
  //             "is_hotel_admin": false,
  //             "created_at": "2025-10-24 05:41:10",
  //             "updated_at": "2025-10-24 05:41:10"
  //         }
  //     ]
  // }
  return userAxiosInstance.get(`/api/pms/dashboard/staffs/${organization.LHE}`);
};

export const verifyStaffs = (values) => {
  // {
  //   "staff_id": 903,
  //   "is_verified_hotel_staff": "false", // "true" for verified, "false" for rejected
  //   "is_active": true
  // }
  return userAxiosInstance.patch(
    `/api/pms/dashboard/staffs/${organization.LHE}`,
    values
  );
};

export const staffProfile = (values) => {
  return userAxiosInstance.post(
    "/custom_users/api/create_staff_profile/",
    values
  );
};

export const listDepartments = (org_id) => {
  return userAxiosInstance.get(`/org/api/list_departments/${org_id}`);
};

export const listDesignations = (dept_id) => {
  return userAxiosInstance.get(`/org/api/list_staff_designations/${dept_id}`);
};

export const staffProfileUpdate = (values) => {
  return userAxiosInstance.put("/custom_users/api/update-profile/", values);
};
