import { userAxiosInstance } from "../api/axiosInstance";

//? ============================================= Amenity =============================================

export const addAmenityType = (values) => {
  //   values = { name: "Basic Facilities", description: "Basic amenities" };
  return userAxiosInstance.post(
    "/api/pms/room-management/amenity-types/",
    values
  );
};

export const getAmenityTypes = () => {
  // {
  //     "success": true,
  //     "data": [
  //         {
  //             "id": 1,
  //             "name": "Basic Facilities",
  //             "description": "Test",
  //             "is_active": true,
  //         }
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/amenity-types/");
};

export const updateSingleAmenityType = ({ id, ...values }) => {
  //   values = { name: "Basic Facilities", description: "Test", is_active: true };
  return userAxiosInstance.patch(
    `/api/pms/room-management/amenity-types/${id}/`,
    values
  );
};

export const getSingleAmenityTypes = (amenityTypeId) => {
  // {
  //     "success": true,
  //     "data": {
  //         "id": 1,
  //         "name": "Basic Facilities",
  //         "description": "Test"
  //     }
  // }
  return userAxiosInstance.get(
    `/api/pms/room-management/amenity-types/${amenityTypeId}/`
  );
};

export const addAmenity = (values) => {
  // values = { name: "Air Conditioner", description: "AC", amenity_type: 1 };
  return userAxiosInstance.post("/api/pms/room-management/amenities/", values);
};

export const getAllAmenities = () => {
  // {
  //     "success": true,
  //     "data": [
  //         {
  //             "id": 1,
  //             "amenity_type": 1,
  //             "amenity_type_detail": {
  //                 "id": 1,
  //                 "name": "Basic Facilities",
  //                 "description": "Test"
  //             },
  //             "name": "Ac",
  //             "description": "TEST",
  //             "is_active": true,
  //         }
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/amenities/");
};

export const updateSingleAmenity = (amenityId, values) => {
  // values = { name: "Air Conditioner", description: "AC", amenity_type: 1, "is_active": true, };
  return userAxiosInstance.patch(
    `/api/pms/room-management/amenities/${amenityId}/`,
    values
  );
};

export const getAmenitiesByType = (amenityTypeId) => {
  // {
  //     "success": true,
  //     "data": [
  //         {
  //             "id": 1,
  //             "amenity_type": 1,
  //             "amenity_type_detail": {
  //                 "id": 1,
  //                 "name": "Basic Facilities",
  //                 "description": "Test"
  //             },
  //             "name": "Ac",
  //             "description": "TEST",
  //             "is_active": true,
  //         }
  //     ]
  // }
  return userAxiosInstance.get(
    `/api/pms/room-management/amenities/by-type/${amenityTypeId}`
  );
};

export const getSingleAmenity = (amenityId) => {
  // {
  //     "success": true,
  //     "data": {
  //         "id": 1,
  //         "amenity_type": 1,
  //         "amenity_type_detail": {
  //             "id": 1,
  //             "name": "Basic Facilities",
  //             "description": "Test"
  //         },
  //         "name": "Ac",
  //         "description": "TEST"
  //     }
  // }
  return userAxiosInstance.get(
    `/api/pms/room-management/amenities/${amenityId}/`
  );
};
