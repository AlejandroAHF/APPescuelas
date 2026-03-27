export interface User {
  id?: number;
  nombre: string;
  usuario: string;
  password?: string;
  tipo_usuario: "Administrador" | "Usuario";
  activo?: boolean;
} 