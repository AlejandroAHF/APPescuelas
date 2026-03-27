export interface Alumno {
  id?: number;
  nombre_completo: string;
  direccion: string;
  telefono: string;
  email: string;
  genero: string;
  foto?: File | string | null;
  latitude: number;
  longitude: number;
  id_grado: number;
  id_seccion: number;
  id_school: number;
  activo?: boolean;
}