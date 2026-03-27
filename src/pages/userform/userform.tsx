import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { User } from "../../types/usuario";
import { createUser, updateUser, getUserById } from "../../services/usuarioService";
import styles from "./userform.module.css";

export default function UserForm() {

  const { id } = useParams();
  const navigate = useNavigate();
  const userId = id ? Number(id) : undefined;

  const isEditMode = !!userId;

  const [formData, setFormData] = useState<User>({
    nombre: "",
    usuario: "",
    password: "",
    tipo_usuario: "Usuario",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId) {
      fetchUser(userId);
    }
  }, [userId]);

  const fetchUser = async (id: number) => {
    try {
      const user = await getUserById(id);

      setFormData({
        nombre: user.nombre,
        usuario: user.usuario,
        tipo_usuario: user.tipo_usuario,
        password: user.password,
      });

    } catch (error) {
      console.error("Error cargando usuario", error);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (userId) {
        await updateUser(userId, formData);
        alert("Usuario actualizado correctamente");
      } else {
        await createUser(formData);
        alert("Usuario creado correctamente");
      }
      navigate("/usuarioslist");
    } catch (error) {
      console.error(error);
      alert("Ocurrió un error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.userWrapper}>
      <div className={styles.userCard}>
        <h2 className={styles.userTitle}>
          {isEditMode ? "Editar Usuario" : "Crear Usuario"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.userForm}>
          <div className={styles.userGrid}>

            <input
              type="text"
              name="nombre"
              placeholder="Nombre completo"
              value={formData.nombre}
              onChange={handleChange}
              required
              className={styles.userInput}
            />

            <input
              type="text"
              name="usuario"
              placeholder="Nombre de usuario"
              value={formData.usuario}
              onChange={handleChange}
              required
              className={styles.userInput}
            />

            <input
              type="password"
              name="password"
              placeholder={
                isEditMode
                  ? "Nueva contraseña (opcional)"
                  : "Contraseña"
              }
              value={formData.password}
              onChange={handleChange}
              required={!isEditMode}
              className={`${styles.userInput} ${styles.fullWidth}`}
            />

            <select
              name="tipo_usuario"
              value={formData.tipo_usuario}
              onChange={handleChange}
              className={`${styles.userInput} ${styles.fullWidth}`}
            >
              <option value="Administrador">Administrador</option>
              <option value="Usuario">Usuario</option>
            </select>

          </div>

          <button
            type="submit"
            disabled={loading}
            className={styles.userButton}
          >
            {isEditMode ? "Actualizar Usuario" : "Crear Usuario"}
          </button>
        </form>
      </div>
    </div>
  );
}