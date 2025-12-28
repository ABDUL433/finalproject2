import api from "./axiosConfig";

export const scanQr = (qrData) =>
  api.post("/gate/scan", null, { params: { qrData } });
