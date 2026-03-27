import React, { useState, useEffect } from "react";
import styles from "./schoolayout.module.css";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/authServices";

interface Props {
  children: React.ReactNode;
}

export const SchoolLayout: React.FC<Props> = ({ children }) => {
  const [tipo_usuario, setTipoUsuario] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTipoUsuario(localStorage.getItem("user_role"));
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className={styles.container}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>Logo</div>

        <nav className={styles.menu}>
          <Link to="/dashboard">Dashboard</Link>

          {tipo_usuario === "Administrador" && (
            <Link to="/schoollist">Escuelas</Link>
          )}

          <Link to="/padreslist">Padres</Link>
          <Link to="/alumnoslist">Alumnos</Link>

          {tipo_usuario === "Administrador" && (
            <Link to="/usuarioslist">Usuarios</Link>
          )}

          <Link to="/reportes">Reportes</Link>
        </nav>
      </aside>

      <main className={styles.main}>
        <div className={styles.header}>
          <div
            className={styles.userMenu}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {localStorage.getItem("user_name")}

            {menuOpen && (
              <div className={styles.dropdown}>
                <button onClick={handleLogout}>
                  Cerrar sesión
                </button>
              </div>
            )}
          </div>
        </div>

        {children}
      </main>
    </div>
  );
};