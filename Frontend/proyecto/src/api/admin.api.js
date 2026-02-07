import http from "./http";

// USERS
export const adminGetUsers = () => http.get("/users");
export const adminCreateUser = (data) => http.post("/users", data);
export const adminUpdateUser = (id, data) => http.put(`/users/${id}`, data);
export const adminDeleteUser = (id) => http.delete(`/users/${id}`);

// PRODUCTS
export const adminGetProducts = () => http.get("/products");
export const adminCreateProduct = (data) => http.post("/products", data);
export const adminUpdateProduct = (id, data) => http.put(`/products/${id}`, data);
export const adminDeleteProduct = (id) => http.delete(`/products/${id}`);

// PEDIDOS
export const adminGetPedidos = () => http.get("/pedidos");
export const adminUpdatePedido = (id, data) => http.put(`/pedidos/${id}`, data);
export const adminDeletePedido = (id) => http.delete(`/pedidos/${id}`);
