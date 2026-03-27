import api from '../api/axios';
import type { AuthResponse } from '../types';

export const login = async (usuario: string, password: string): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/login', { usuario, password });
    
    // Guardamos el token en el storage
    localStorage.setItem('token', data.access_token);
    return data;
};

export const logout = async () => {
    await api.post('/logout');
    localStorage.removeItem('token');
};