import api from "../api/axios";
import type { Grado } from "../types/grado";

export const getGrado = async (): Promise<Grado[]> => {
  const response = await api.get("/grados");
  return response.data.data;
};