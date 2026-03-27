import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { School } from "../../types/school";
import { getSchool, deleteSchool } from "../../services/schoolService";
import styles from "./schoollist.module.css";
import { SchoolLayout } from "../../layout/schoolayout";

export const SchoolList = () => {
  const [schools, setSchools] = useState<School[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    const fetchSchools = async () => {
      try {
        const data: School[] = await getSchool();

        if (isMounted) {
          const activos = data.filter(
            (school) => Boolean(school.activo)
          );
          setSchools(activos);
        }
      } catch (error) {
        console.error("Error cargando escuelas", error);
      }
    };

    fetchSchools();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id?: number) => {
    if (!id) return;

    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar esta escuela?"
    );

    if (!confirmDelete) return;

    try {
      await deleteSchool(id);

      // actualizar lista después de eliminar
      setSchools((prev) =>
        prev.filter((school) => school.id !== id)
      );
    } catch (error) {
      console.error("Error eliminando escuela", error);
    }
  };

  // función segura para la imagen
  const getImageUrl = (foto?: File | string | null) => {
    if (!foto) return "/no-image.png";

    if (typeof foto === "string") {
      return foto;
    }

    return "/no-image.png";
  };

  return (
    <SchoolLayout>
      <div className={styles.schoolContainer}>
        <div className={styles.schoolHeader}>
          <h2>Listado de Escuelas</h2>

          <button
            className={styles.btnAdd}
            onClick={() => navigate("/formschool")}
          >
            + Agregar Escuela
          </button>
        </div>

        <div className={styles.schoolGrid}>
          {schools.length === 0 ? (
            <p>No hay escuelas registradas.</p>
          ) : (
            schools.map((school) => (
              <div key={school.id} className={styles.schoolCard}>
                <img
                  src={getImageUrl(school.foto)}
                  alt={school.nombre}
                  className={styles.schoolImg}
                />

                <div className={styles.schoolInfo}>
                  <h3>{school.nombre}</h3>

                  <p>
                    <strong>Dirección:</strong> {school.direccion}
                  </p>

                  <p>
                    <strong>Email:</strong> {school.email}
                  </p>

                  <p>
                    <strong>Ubicación:</strong>{" "}
                    {school.latitude}, {school.longitude}
                  </p>
                </div>

                <div className={styles.schoolActions}>
                  <button
                    className={styles.btnEdit}
                    onClick={() =>
                      navigate(`/formschool/${school.id}`)
                    }
                  >
                    Editar
                  </button>

                  <button
                    className={styles.btnDelete}
                    onClick={() =>
                      handleDelete(school.id)
                    }
                  >
                    Desactivar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </SchoolLayout>
  );
};