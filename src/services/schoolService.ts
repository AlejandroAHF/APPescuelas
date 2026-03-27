import api from "../api/axios";
import type { School } from "../types/school";

//SCHOOL

// GET /school
export const getSchool = async (): Promise<School[]> => {
  const response = await api.get("/school");
  return response.data.data;
};

// GET /school/{id}
export const getSchoolById = async (id: number): Promise<School> => {
  const response = await api.get(`/school/${id}`);
  return response.data.data;
};

// POST /school
export const createSchool = async (
  formData: FormData
): Promise<School> => {
  const response = await api.post("/school", formData);
  return response.data;
};

// PUT /school/{id}
export const updateSchool = async (
  id: number,
  data: FormData
): Promise<School> => {
  const response = await api.post<School>(`/school/${id}?_method=PUT`,data);
  return response.data;
};

// DELETE /school/{id}
export const deleteSchool = async (id: number): Promise<void> => {
  await api.delete(`/school/${id}`);
};