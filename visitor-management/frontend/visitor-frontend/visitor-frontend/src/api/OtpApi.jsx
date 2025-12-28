import axios from "axios";

const BASE_URL = "http://localhost:8080/api/otp";

export const verifyOtp = (visitId, otp) => {
  return axios.post(`${BASE_URL}/verify`, {
    visitId: Number(visitId), // VERY IMPORTANT
    otp: otp
  });
};
