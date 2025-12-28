import api from "./axiosInstance";

export const getProducts = () => api.get("/products");
export const addProduct = (data) => api.post("/products", data);
export const getProductById = (id) => api.get(`/products/${id}`);

