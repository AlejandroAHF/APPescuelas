import api from "../api/axios";
import type { User } from "../types/usuario";

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get("/usuarios");
  return response.data.data;
};

export const getUserById = async (id: number): Promise<User> => {
  const response = await api.get(`/usuarios/${id}`);
  return response.data.data;
};

export const createUser = async (
  data: User
): Promise<User> => {
  const response = await api.post("/usuarios", data);
  return response.data.data;
};

export const updateUser = async (
  id: number,
  data: User
): Promise<User> => {
  const response = await api.post(`/usuarios/${id}?_method=PUT`,data);
  return response.data.data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await api.delete(`/school/${id}`);
};