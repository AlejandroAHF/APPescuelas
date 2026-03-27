import api from "../api/axios";
import type { Padre } from "../types/padre";


export const getPadre = async (): Promise<Padre[]> => {
  const response = await api.get("/padres");
  return response.data.data;
};

export const getPadreById = async (id: number): Promise<Padre> => {
  const response = await api.get(`/padres/${id}`);
  return response.data.data;
};

export const createPadre = async (
  data: Padre
): Promise<Padre> => {
  const response = await api.post("/padres", data);
  return response.data;
};

export const updatePadre = async (
  id: number,
  data: Padre
): Promise<Padre> => {
  const response = await api.post(`/padres/${id}?_method=PUT`,data);
  return response.data;
};

export const deletePadre = async (id: number): Promise<void> => {
  await api.delete(`/padres/${id}`);
};