import api from "../api/axios";
import type { PadreAlumno } from "../types/padrealumno";


export const getPadreAlumno = async (): Promise<PadreAlumno[]> => {
  const response = await api.get("/padresalumnos");
  return response.data.data;
};

export const getPadreAlumnoById = async (id: number): Promise<PadreAlumno> => {
  const response = await api.get(`/padresalumnos/${id}`);
  return response.data.data;
};

export const createPadreAlumno = async (
  data: PadreAlumno
): Promise<PadreAlumno> => {
  const response = await api.post("/padresalumnos", data);
  return response.data;
};

// padrealumnoService.ts
export const updatePadreAlumno = async (data: { id_padre: number; id_alumno: number; parentesco: string }) => {
  // Usamos el id_padre como identificador en la URL para que Laravel sepa a quién buscar
  const response = await api.put(`/padresalumnos/${data.id_padre}`, data);
  return response.data;
};

export const deletePadreAlumno = async (id: number): Promise<void> => {
  await api.delete(`/padresalumnos/${id}`);
};