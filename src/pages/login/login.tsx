import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from './../../services/authServices';
import styles from './login.module.css'

export const LoginView = () => {
    const [usuario, setUsuario] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const data = await login(usuario, password);
            // Guardamos el rol para las rutas protegidas
            localStorage.setItem('user_role', data.user.tipo_usuario);
            localStorage.setItem("token", data.access_token);
            localStorage.setItem("user_name",data.user.nombre);
            
            // Redirigir según el éxito
            navigate('/dashboard');
        } catch (err: unknown) {
            setError('Credenciales incorrectas. Intente de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.loginCard}>
                <h1 className={styles.logoText}>Logo</h1>
                <h2 className={styles.title}>Iniciar Sesión</h2>
                
                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Usuario</label>
                        <input 
                            type="text" 
                            value={usuario}
                            onChange={(e) => setUsuario(e.target.value)}
                            className={styles.input}
                            placeholder="Ingrese su usuario"
                            required
                        />
                    </div>

                    <div className={styles.inputGroup}>
                        <label className={styles.label}>Contraseña</label>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={styles.input}
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    {error && <p className={styles.errorText}>{error}</p>}

                    <button 
                        type="submit" 
                        disabled={loading}
                        className={styles.button}
                        style={{opacity: loading ? 0.7 : 1}}
                    >
                        {loading ? 'Cargando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
};