export interface User {
    id: number;
    nombre: string;
    usuario: string;
    tipo_usuario: 'Administrador' | 'Usuario';
}

export interface School {
    id?: number;
    nombre: string;
    direccion: string;
    email: string;
    foto?: string;
    latitud?: number;
    longitude?: number;
    id_usuario: number;
}

export interface AuthResponse {
    access_token: string;
    token_type: string;
    expires_in: number;
    user: User;
}