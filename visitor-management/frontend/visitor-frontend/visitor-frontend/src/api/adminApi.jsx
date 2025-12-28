import api from "./axiosConfig";

export const getAuditLogs = () =>
  api.get("/admin/audit");
