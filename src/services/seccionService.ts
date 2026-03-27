import api from "../api/axios";
import type { Seccion } from "../types/seccion";

export const getSeccion = async (): Promise<Seccion[]> => {
  const response = await api.get("/secciones");
  return response.data.data;
};