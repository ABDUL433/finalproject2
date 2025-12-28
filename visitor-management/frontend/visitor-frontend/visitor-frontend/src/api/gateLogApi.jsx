import axios from "axios";

export const getGateLogs = () => {
  return axios.get("http://localhost:8080/api/gate/logs");
};
