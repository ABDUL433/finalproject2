import axios from "axios";

const BASE_URL = "http://localhost:8080/api/visit";

export const registerVisit = (data) => {
  return axios.post(`${BASE_URL}/register`, data);
};
