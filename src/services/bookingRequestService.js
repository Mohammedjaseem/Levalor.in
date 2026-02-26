import { publicAxiosInstance } from "../api/axiosInstance";

export const publicApi = {
  createPublicBooking: (bookingData) => {
    // bookingData (form-data) = {
    //     org: 15,
    //     guest_name: "anwar test",
    //     guest_phone: "6325632565",
    //     guest_email: "sinan@bizforz.com",
    //     check_in: "2026-01-05",
    //     check_out: "2026-01-06",
    //     room_type: 28,
    //     adults: 2,
    //     children: 0,
    //     special_request: "nothing",
    // }
    return publicAxiosInstance.post(
      "/api/pms/bookings/create-public-booking/",
      bookingData,
    );
  },

  getAllPublicRoomTypeListing: (params = {}) => {
    // params = {
    //   org: 15,
    //   check_in: "2026-02-06",
    //   check_out: "2026-02-07",
    // };
    // {
    //     "success": true,
    //     "message": "Room types fetched successfully",
    //     "data": [
    //         {
    //             "id": 28,
    //             "name": "Premium",
    //             "max_guests": 2,
    //             "bed_type": "King",
    //             "area": 240.0,
    //             "description": "Test",
    //             "images": [
    //                 {
    //                     "id": 21,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/7b960eb1-672f-492c-a507-debfa09e538e.jpeg",
    //                     "display_order": 1
    //                 },
    //                 {
    //                     "id": 22,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/843cc443-5e34-4af6-9276-59214455950c.jpeg",
    //                     "display_order": 2
    //                 }
    //             ],
    //             "amenities": [
    //                 {
    //                     "id": 8,
    //                     "name": "Shower",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 5,
    //                     "name": "Fan",
    //                     "amenity_type": "Room Features"
    //                 }
    //             ],
    //             "meal_plan_prices": {
    //                 "CP": {
    //                     "rate_plan_id": 26,
    //                     "name": "Premium CP",
    //                     "meal_plan": "CP",
    //                     "price": "2999.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast only."
    //                 },
    //                 "EP": {
    //                     "rate_plan_id": 25,
    //                     "name": "Premium EP",
    //                     "meal_plan": "EP",
    //                     "price": "2699.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room only, no meals included."
    //                 }
    //             },
    //             "availability": {
    //                 "check_in": "2026-02-08",
    //                 "total_rooms": 5,
    //                 "booked_rooms": 2,
    //                 "available_rooms": 3,
    //                 "occupancy_percent": 40,
    //                 "status": "available",
    //                 "label": "Available"
    //             }
    //         },
    //         {
    //             "id": 27,
    //             "name": "Standard",
    //             "max_guests": 2,
    //             "bed_type": "King",
    //             "area": 132.0,
    //             "description": "Test",
    //             "images": [
    //                 {
    //                     "id": 19,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/2ac73313-41b0-4760-b639-345b6d65ee38.jpeg",
    //                     "display_order": 1
    //                 },
    //                 {
    //                     "id": 20,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/62f1ca33-e7f2-4478-94f9-958d8615664a.jpeg",
    //                     "display_order": 2
    //                 }
    //             ],
    //             "amenities": [
    //                 {
    //                     "id": 8,
    //                     "name": "Shower",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 5,
    //                     "name": "Fan",
    //                     "amenity_type": "Room Features"
    //                 }
    //             ],
    //             "meal_plan_prices": {
    //                 "CP": {
    //                     "rate_plan_id": 28,
    //                     "name": "Standard CP",
    //                     "meal_plan": "CP",
    //                     "price": "2499.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast only."
    //                 },
    //                 "EP": {
    //                     "rate_plan_id": 27,
    //                     "name": "Standard EP",
    //                     "meal_plan": "EP",
    //                     "price": "2299.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room only, no meals included."
    //                 }
    //             },
    //             "availability": {
    //                 "check_in": "2026-02-08",
    //                 "total_rooms": 7,
    //                 "booked_rooms": 3,
    //                 "available_rooms": 4,
    //                 "occupancy_percent": 43,
    //                 "status": "available",
    //                 "label": "Available"
    //             }
    //         },
    //         {
    //             "id": 30,
    //             "name": "Suite",
    //             "max_guests": 2,
    //             "bed_type": "King",
    //             "area": 450.0,
    //             "description": "",
    //             "images": [
    //                 {
    //                     "id": 24,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/8a2093d7-6bfe-484c-81dd-d51c39b273f7.jpeg",
    //                     "display_order": 1
    //                 }
    //             ],
    //             "amenities": [
    //                 {
    //                     "id": 9,
    //                     "name": "Ac",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 5,
    //                     "name": "Fan",
    //                     "amenity_type": "Room Features"
    //                 }
    //             ],
    //             "meal_plan_prices": {
    //                 "CP": {
    //                     "rate_plan_id": 30,
    //                     "name": "Suite CP",
    //                     "meal_plan": "CP",
    //                     "price": "3999.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast only."
    //                 },
    //                 "EP": {
    //                     "rate_plan_id": 29,
    //                     "name": "Suite EP",
    //                     "meal_plan": "EP",
    //                     "price": "3699.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room only, no meals included."
    //                 }
    //             },
    //             "availability": {
    //                 "check_in": "2026-02-08",
    //                 "total_rooms": 1,
    //                 "booked_rooms": 0,
    //                 "available_rooms": 1,
    //                 "occupancy_percent": 0,
    //                 "status": "available",
    //                 "label": "Available"
    //             }
    //         },
    //         {
    //             "id": 31,
    //             "name": "Test Type",
    //             "max_guests": 2,
    //             "bed_type": "Double",
    //             "area": 250.0,
    //             "description": "Test Room",
    //             "images": [
    //                 {
    //                     "id": 26,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/7441a744-638a-430e-9e92-b791d1f65200.jpeg",
    //                     "display_order": 1
    //                 },
    //                 {
    //                     "id": 27,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/1bb26fa2-e064-4f7d-b517-a71f0cd99848.jpeg",
    //                     "display_order": 2
    //                 },
    //                 {
    //                     "id": 25,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/2425edc4-e839-42e6-b62b-1ab35c70bcec.jpeg",
    //                     "display_order": 3
    //                 }
    //             ],
    //             "amenities": [
    //                 {
    //                     "id": 12,
    //                     "name": "Air Conditioning",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 24,
    //                     "name": "Daily Housekeeping",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 32,
    //                     "name": "Fan Mode (Optional)",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 28,
    //                     "name": "Full-Length Mirror",
    //                     "amenity_type": "Basic Facilities"
    //                 }
    //             ],
    //             "meal_plan_prices": {
    //                 "AP": {
    //                     "rate_plan_id": 24,
    //                     "name": "Test Type AP",
    //                     "meal_plan": "AP",
    //                     "price": "32.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + all three meals (breakfast, lunch, and dinner)."
    //                 },
    //                 "CP": {
    //                     "rate_plan_id": 22,
    //                     "name": "Test Type CP",
    //                     "meal_plan": "CP",
    //                     "price": "24.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast only."
    //                 },
    //                 "EP": {
    //                     "rate_plan_id": 21,
    //                     "name": "Test Type EP",
    //                     "meal_plan": "EP",
    //                     "price": "20.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room only, no meals included."
    //                 },
    //                 "MAP": {
    //                     "rate_plan_id": 23,
    //                     "name": "Test Type MAP",
    //                     "meal_plan": "MAP",
    //                     "price": "28.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast and one main meal (lunch or dinner)."
    //                 }
    //             },
    //             "availability": {
    //                 "check_in": "2026-02-08",
    //                 "total_rooms": 1,
    //                 "booked_rooms": 0,
    //                 "available_rooms": 1,
    //                 "occupancy_percent": 0,
    //                 "status": "available",
    //                 "label": "Available"
    //             }
    //         }
    //     ]
    // }
    return publicAxiosInstance.get(
      "/api/pms/public/room_management/room-types/",
      {
        params: params,
      },
    );
  },

  getSinglePublicRoomTypeListing: (roomTypeId, params) => {
    // params = {
    //   org: 15,
    // };
    // {
    //     "success": true,
    //     "message": "Room type fetched successfully",
    //     "data": [
    //         {
    //             "id": 28,
    //             "name": "Premium",
    //             "max_guests": 2,
    //             "bed_type": "King",
    //             "area": 240.0,
    //             "description": "Test",
    //             "images": [
    //                 {
    //                     "id": 21,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/7b960eb1-672f-492c-a507-debfa09e538e.jpeg",
    //                     "display_order": 1
    //                 },
    //                 {
    //                     "id": 22,
    //                     "url": "https://connectv2s3.s3.ap-south-1.amazonaws.com/pms/room_type_images/843cc443-5e34-4af6-9276-59214455950c.jpeg",
    //                     "display_order": 2
    //                 }
    //             ],
    //             "amenities": [
    //                 {
    //                     "id": 8,
    //                     "name": "Shower",
    //                     "amenity_type": "Basic Facilities"
    //                 },
    //                 {
    //                     "id": 5,
    //                     "name": "Fan",
    //                     "amenity_type": "Room Features"
    //                 }
    //             ],
    //             "meal_plan_prices": {
    //                 "CP": {
    //                     "rate_plan_id": 26,
    //                     "name": "Premium CP",
    //                     "meal_plan": "CP",
    //                     "price": "2999.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room + breakfast only."
    //                 },
    //                 "EP": {
    //                     "rate_plan_id": 25,
    //                     "name": "Premium EP",
    //                     "meal_plan": "EP",
    //                     "price": "2699.00",
    //                     "start_date": null,
    //                     "end_date": null,
    //                     "remarks": "Room only, no meals included."
    //                 }
    //             },
    //             "availability": {
    //                 "check_in": null,
    //                 "total_rooms": 5,
    //                 "booked_rooms": 0,
    //                 "available_rooms": 5,
    //                 "occupancy_percent": 0,
    //                 "status": "available",
    //                 "label": "Available"
    //             }
    //         }
    //     ]
    // }
    return publicAxiosInstance.get(
      `/api/pms/public/room_management/room-types/${roomTypeId}/`,
      {
        params: params,
      },
    );
  },

  submitFeedback: (feedbackData) => {
    // bookingData (form-data) = {
    //     unique_id: "8e2e7eb7-556f-498c-871f-530d8781215b", (will get from route path after booking-feedback/uniqueID)
    //     rating: 5, (1 to 5)
    //     feedback: "very good hotel",
    // }
    return publicAxiosInstance.post(
      "/api/pms/public/submit-feedback-form/",
      feedbackData,
    );
  },
};
