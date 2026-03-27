import api from "../api/axios";
import type { Alumno } from "../types/alumno";

//ALUMNOS

// GET /alumnos
export const getAlumno = async (): Promise<Alumno[]> => {
  const response = await api.get("/alumnos");
  return response.data.data;
};

// GET /alumnos/{id}
export const getAlumnoById = async (id: number): Promise<Alumno> => {
  const response = await api.get(`/alumnos/${id}`);
  return response.data.data;
};

// POST /alumnos
export const createAlumno = async (formData: FormData): Promise<Alumno> => {
  const response = await api.post("/alumnos", formData);
  return response.data;
};

// PUT /alumnos/{id}
export const updateAlumno = async (id: number,data: FormData): Promise<Alumno> => {
  const response = await api.post<Alumno>(`/alumnos/${id}?_method=PUT`,data);
  return response.data;
};

// DELETE /alumnos/{id}
export const deleteAlumno = async (id: number): Promise<void> => {
  await api.delete(`/alumnos/${id}`);
};