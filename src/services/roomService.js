import { userAxiosInstance } from "../api/axiosInstance";
import organization from "../constants/organizations";

//? ============================================= Room Type =============================================

export const addRoomType = (values) => {
  // values = {
  //            "name": "Jnr Suite 3",
  //            "max_guests": "2",
  //            "bed_type": "King", // King,Queen,Double,Single, Twin
  //            "area": "204", // in sqft
  //            "amenities_ids": [1,2],
  //            "description": "Suite room with city view",
  //            "pictures": 5 files, // image_order (add a order for each image file)
  //            "image_order": [{"name":"room1.jpg","display_order":1},{"name":"room2.jpg","display_order":2}]
  //        };
  return userAxiosInstance.post("/api/pms/room-management/room-types/", values);
};

export const getAllRoomTypesUnderOrg = (params = {}) => {
  const defaultParams = { org_id: organization.LHE };
  const queryParams = { ...defaultParams, ...params };
  // {
  //     "success": true,
  //     "count": 1,
  //     "data": [
  //         {
  //             "id": 14,
  //             "org": 1,
  //             "name": "Jnr Suite 3",
  //             "max_guests": 2,
  //             "bed_type": "King",
  //             "area": 204.0,
  //             "is_active": true,
  //             "amenities": [
  //                 {
  //                     "id": 1,
  //                     "amenity_type": 1,
  //                     "amenity_type_detail": {
  //                         "id": 1,
  //                         "name": "Basic Facilities",
  //                         "description": "Test Three",
  //                         "is_active": true
  //                     },
  //                     "name": "Ac",
  //                     "description": "TEST",
  //                     "is_active": true
  //                 }
  //             ],
  //             "description": "Suite room with city view",
  //             "images": [
  //                 {
  //                     "id": 1,
  //                     "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/assets_task_01jxy2jtwger2vr60r0j26snq7_1750134866_img_0.webp",
  //                     "display_order": 1,
  //                     "uploaded_at": "2025-10-14T19:18:49.115657+05:30"
  //                 },
  //                 {
  //                     "id": 2,
  //                     "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/Vehicle_Maintance_Request_Rejected.jpg",
  //                     "display_order": 2,
  //                     "uploaded_at": "2025-10-14T19:18:49.828827+05:30"
  //                 },
  //                 {
  //                     "id": 3,
  //                     "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/Vehicle_Maintance_Request_Approved.jpg",
  //                     "display_order": 3,
  //                     "uploaded_at": "2025-10-14T19:18:50.457101+05:30"
  //                 },
  //                 {
  //                     "id": 4,
  //                     "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/20250403_1509_Man_Faces_Lion_simple_compose_01jqxga22pfrqvc3jdkwnkw4d6.png",
  //                     "display_order": 4,
  //                     "uploaded_at": "2025-10-14T19:18:51.985068+05:30"
  //                 },
  //                 {
  //                     "id": 5,
  //                     "picture": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/DALLE_2025-02-03_22.29.01_-_A_joyful_young_child_eating_an_ice_cream_cone_.webp",
  //                     "display_order": 5,
  //                     "uploaded_at": "2025-10-14T19:18:52.213511+05:30"
  //                 }
  //             ]
  //         },
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/room-types/", {
    params: queryParams,
  });
};

export const updateSingleRoomType = ({ id, ...values }) => {
  // values = {
  //            "name": "Jnr Suite 3",
  //            "max_guests": "2",
  //            "bed_type": "King", // King,Queen,Double,Single, Twin
  //            "area": "204", // in sqft
  //            "is_active": true,
  //            "amenities_ids": [1,2],
  //            "description": "Suite room with city view",
  //            "pictures": 5 files, // image_order (add a order for each image file)
  //            "image_order": [{"name":"room1.jpg","display_order":1},{"name":"room2.jpg","display_order":2}]
  //        };
  return userAxiosInstance.patch(
    `/api/pms/room-management/room-types/${id}/`,
    values
  );
};

//? ============================================= Room =============================================

export const addRoom = (values) => {
  // values = {
  //            "room_type": "15",
  //            "org": "15",
  //            "room_number": "a110",
  //            "floor_number": "1",
  //            "remarks": "nothing",
  //        };
  return userAxiosInstance.post("/api/pms/room-management/rooms/", values);
};

export const getAllRoomsUnderOrg = (params = {}) => {
  const defaultParams = { org_id: organization.LHE };
  const queryParams = { ...defaultParams, ...params };
  // {
  //     "success": true,
  //     "count": 5,
  //     "data": [
  //         {
  //             "id": 6,
  //             "org": 15,
  //             "room_type": 14,
  //             "room_type_name": "Jnr Suite 3",
  //             "room_number": "5",
  //             "floor_number": 1,
  //             "is_clean": false,
  //             "is_active": true,
  //             "added_by": 685,
  //             "updated_by": 718,
  //             "room_status": "Occupied"
  //         },
  //         {
  //             "id": 7,
  //             "org": 15,
  //             "room_type": 14,
  //             "room_type_name": "Jnr Suite 3",
  //             "room_number": "55",
  //             "floor_number": 1,
  //             "is_clean": false,
  //             "is_active": false,
  //             "added_by": 685,
  //             "updated_by": 718,
  //             "room_status": "Under Cleaning"
  //         },
  //         {
  //             "id": 8,
  //             "org": 15,
  //             "room_type": 14,
  //             "room_type_name": "Jnr Suite 3",
  //             "room_number": "55A",
  //             "floor_number": 1,
  //             "is_clean": true,
  //             "is_active": true,
  //             "added_by": 685,
  //             "updated_by": 718,
  //             "room_status": "Vacant"
  //         },
  //         {
  //             "id": 1,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "room_number": "A10",
  //             "floor_number": 1,
  //             "is_clean": false,
  //             "is_active": false,
  //             "added_by": 685,
  //             "updated_by": 718,
  //             "room_status": "Blocked"
  //         },
  //         {
  //             "id": 4,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "room_number": "A101",
  //             "floor_number": 1,
  //             "is_clean": true,
  //             "is_active": true,
  //             "added_by": 685,
  //             "updated_by": 685,
  //             "room_status": "Vacant"
  //         }
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/rooms/", {
    params: queryParams,
  });
};

export const updateSingleRoom = ({ id, ...values }) => {
  // values = {
  //            "room_type": "15",
  //            "org": "15",
  //            "room_number": "a110",
  //            "floor_number": "1",
  //            "remarks": "nothing",
  //            "is_clean": true,
  //            "is_active": true,
  //            "room_status": "Vacant", // Vacant, Under Cleaning, Blocked, Occupied, Reserved, Billed

  //        };
  return userAxiosInstance.patch(
    `/api/pms/room-management/rooms/${id}/`,
    values
  );
};

export const getSingleRoom = (roomId) => {
  // {
  //     "success": true,
  //     "data": {
  //         "id": 4,
  //         "org": 15,
  //         "room_type": 15,
  //         "room_type_name": "Test Room",
  //         "room_number": "A101",
  //         "floor_number": 1,
  //         "is_clean": true,
  //         "is_active": true,
  //         "added_by": 685,
  //         "updated_by": 685,
  //     }
  // }
  return userAxiosInstance.get(`/api/pms/room-management/rooms/${roomId}/`);
};

//? ============================================= Room Type Rate =============================================

export const addRoomTypeRate = (values) => {
  // values = {
  //            "room_type": "15",
  //            "name": "Standard",
  //            "base_price": "2500",
  //            "max_discounted_price": "2200",
  //            "remarks": "Standard rate for deluxe rooms",
  //            "org": "15",
  //        };
  return userAxiosInstance.post("/api/pms/room-management/room-rate/", values);
};

export const getAllRatePlans = (params = {}) => {
  const defaultParams = { org_id: organization.LHE };
  const queryParams = { ...defaultParams, ...params };
  // {
  //     "success": true,
  //     "data": [
  //         {
  //             "id": 4,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "name": "Standard",
  //             "base_price": "2500.00",
  //             "max_discounted_price": "2200.00",
  //             "remarks": "Standard rate for deluxe rooms",
  //             "is_active": true,
  //             "added_on": "2025-10-18T19:14:45.052166+05:30",
  //             "updated_on": "2025-10-18T19:14:45.052166+05:30",
  //             "added_by": 685,
  //             "updated_by": 685
  //         },
  //         {
  //             "id": 5,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "name": "Standard",
  //             "base_price": "2500.00",
  //             "max_discounted_price": "2200.00",
  //             "remarks": "Standard rate for deluxe rooms",
  //             "is_active": true,
  //             "added_on": "2025-10-18T19:15:39.940936+05:30",
  //             "updated_on": "2025-10-18T19:15:39.940936+05:30",
  //             "added_by": 685,
  //             "updated_by": 685
  //         },
  //         {
  //             "id": 6,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "name": "Standard",
  //             "base_price": "2500.00",
  //             "max_discounted_price": "2200.00",
  //             "remarks": "Standard rate for deluxe rooms",
  //             "is_active": true,
  //             "added_on": "2025-10-20T11:27:29.475119+05:30",
  //             "updated_on": "2025-10-20T11:27:29.475119+05:30",
  //             "added_by": 685,
  //             "updated_by": 685
  //         },
  //         {
  //             "id": 7,
  //             "org": 15,
  //             "room_type": 15,
  //             "room_type_name": "Test Room",
  //             "name": "Standard",
  //             "base_price": "500000.00",
  //             "max_discounted_price": "2200.00",
  //             "remarks": "Standard rate for deluxe rooms",
  //             "is_active": true,
  //             "added_on": "2025-10-20T11:27:34.958726+05:30",
  //             "updated_on": "2025-10-20T12:07:10.729494+05:30",
  //             "added_by": 685,
  //             "updated_by": 685
  //         }
  //     ]
  // }
  return userAxiosInstance.get("/api/pms/room-management/room-rate/", {
    params: queryParams,
  });
};

export const updateSingleRoomRate = ({ id, ...values }) => {
  // values = {
  //            "room_type": "15",
  //            "name": "Standard",
  //            "base_price": "2500",
  //            "max_discounted_price": "2200",
  //            "remarks": "Standard rate for deluxe rooms",
  //        };
  return userAxiosInstance.patch(
    `/api/pms/room-management/room-rate/${id}/`,
    values
  );
};

export const getSingleRatePlan = (roomRateId) => {
  // {
  //     "success": true,
  //     "data": {
  //         "id": 7,
  //         "org": 15,
  //         "room_type": 15,
  //         "room_type_name": "Test Room",
  //         "name": "Standard",
  //         "base_price": "500000.00",
  //         "max_discounted_price": "2200.00",
  //         "remarks": "Standard rate for deluxe rooms",
  //         "is_active": true,
  //         "added_on": "2025-10-20T11:27:34.958726+05:30",
  //         "updated_on": "2025-10-20T12:07:10.729494+05:30",
  //         "added_by": 685,
  //         "updated_by": 685
  //     }
  // }
  return userAxiosInstance.get(
    `/api/pms/room-management/room-rate/${roomRateId}/?org_id=15`
  );
};
