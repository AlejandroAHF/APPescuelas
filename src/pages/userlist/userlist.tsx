import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./userlist.module.css";

import { getUsers, deleteUser } from "../../services/usuarioService";
import type { User } from "../../types/usuario";
import { SchoolLayout } from "../../layout/schoolayout";

export const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;
    
    const loadUsers = async () => {
        try {
            const data: User[] = await getUsers();
    
            if (isMounted) {
                const activos = data.filter(
                    (school) => Boolean(school.activo)
                );
                setUsers(activos);
            }
        } catch (error) {
            console.error("Error cargando escuelas", error);
        }
    };
    
    loadUsers();
    
    return () => {
        isMounted = false;
    };
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;

    const confirmDelete = window.confirm(
      "¿Seguro que deseas desactivar este usuario?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);

      // Volver a cargar SOLO activos
      setUsers((prev) =>
        prev.filter((school) => school.id !== id)
      );

    } catch (error) {
      console.error("Error desactivando usuario", error);
    }
  };

  return (
    <SchoolLayout>
      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h2>Usuarios Activos</h2>
            <button
              className={styles.addButton}
              onClick={() => navigate("/usuariosform")}
            >
              + Nuevo Usuario
            </button>
          </div>

          <table className={styles.table}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Acciones</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.nombre}</td>
                    <td>
                      <button
                        className={styles.editButton}
                        onClick={() =>
                          navigate(`/usuariosform/${user.id}`)
                        }
                      >
                        Editar
                      </button>

                      <button
                        className={styles.deleteButton}
                        onClick={() => handleDelete(user.id)}
                      >
                        Desactivar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={2}>No hay usuarios activos</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </SchoolLayout>
  );
};