export interface School {
  id?: number;
  nombre: string;
  direccion: string;
  email: string;
  foto?: File | string | null;
  latitude: number;
  longitude: number;
  id_usuario: number;
  activo?:boolean;
};