import axios from "axios";

const BASE_URL = "http://localhost:8080/api/reception";

export const getPendingVisits = () =>
  axios.get(`${BASE_URL}/pending`);

export const approveVisit = (visitId) =>
  axios.post(`${BASE_URL}/approve/${visitId}`);

export const rejectVisit = (visitId) =>
  axios.post(`${BASE_URL}/reject/${visitId}`);
