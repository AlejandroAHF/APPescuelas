import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Alumno } from "../../types/alumno";
import {
  getAlumno,
  deleteAlumno,
} from "../../services/alumnoService";
import styles from "./alumnolist.module.css";
import { SchoolLayout } from "../../layout/schoolayout";

export default function AlumnosList() {
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [filter, setFilter] = useState<"todos" | "activos" | "inactivos">(
    "todos"
  );
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchAlumnos();
  }, []);

  const fetchAlumnos = async () => {
    setLoading(true);
    try {
      const data = await getAlumno();
      setAlumnos(data);
    } catch (error) {
      console.error(error);
      alert("Error cargando alumnos");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id?: number) => {
    if (!id) return;
  
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar esta escuela?"
    );
  
    if (!confirmDelete) return;
  
    try {
      await deleteAlumno(id);
  
        // actualizar lista después de eliminar
      setAlumnos((prev) =>
        prev.filter((school) => school.id !== id)
      );
    } catch (error) {
      console.error("Error eliminando escuela", error);
    }
  };

  const filteredAlumnos = alumnos.filter((alumno) => {
    if (filter === "activos") return alumno.activo;
    if (filter === "inactivos") return !alumno.activo;
    return true;
  });

  return (
    <SchoolLayout>
        <div className={styles.wrapper}>
            <div className={styles.card}>
                <div className={styles.header}>
                <h2>Lista de Alumnos</h2>

                <button
                    onClick={() => navigate("/alumnoform")}
                    className={styles.createBtn}
                >
                    + Nuevo Alumno
                </button>
                </div>

                <div className={styles.filters}>
                <button
                    onClick={() => setFilter("todos")}
                    className={filter === "todos" ? styles.activeFilter : ""}
                >
                    Todos
                </button>

                <button
                    onClick={() => setFilter("activos")}
                    className={filter === "activos" ? styles.activeFilter : ""}
                >
                    Activos
                </button>

                <button
                    onClick={() => setFilter("inactivos")}
                    className={filter === "inactivos" ? styles.activeFilter : ""}
                >
                    Inactivos
                </button>
                </div>

                {loading ? (
                <p>Cargando...</p>
                ) : (
                <table className={styles.table}>
                    <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Teléfono</th>
                        <th>Email</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                    </thead>
                    <tbody>
                    {filteredAlumnos.map((alumno) => (
                        <tr key={alumno.id}>
                        <td>{alumno.nombre_completo}</td>
                        <td>{alumno.telefono}</td>
                        <td>{alumno.email}</td>
                        <td>
                            <span
                            className={
                                alumno.activo
                                ? styles.badgeActive
                                : styles.badgeInactive
                            }
                            >
                            {alumno.activo ? "Activo" : "Inactivo"}
                            </span>
                        </td>
                        <td className={styles.actions}>
                            <button
                            onClick={() =>
                                navigate(`/alumnoform/${alumno.id}`)
                            }
                            className={styles.editBtn}
                            >
                            Editar
                            </button>

                            <button
                            onClick={() => handleDelete(alumno.id)}
                            className={styles.toggleBtn}
                            >
                            {alumno.activo ? "Desactivar" : "Activar"}
                            </button>
                        </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
                )}
            </div>
        </div>
    </SchoolLayout>
  );
}