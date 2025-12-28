import api from "./axiosConfig";

export const registerVisitor = (data) =>
  api.post("/visitor/register", data);

export const getVisitor = (email) =>
  api.get(`/visitor/${email}`);
