import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Padre } from "../../types/padre";
import { getPadre, deletePadre } from "../../services/padreService";
import styles from "./padreslist.module.css";
import { SchoolLayout } from "../../layout/schoolayout";

export const PadresList = () => {
  const [padres, setPadres] = useState<Padre[]>([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPadres();
  }, []);

  const fetchPadres = async () => {
    setLoading(true);
    try {
      const data = await getPadre();
      setPadres(data);
    } catch (error) {
      console.error(error);
      alert("Error cargando padres");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("¿Seguro que deseas eliminar este padre?")) return;

    try {
      await deletePadre(id);
      setPadres((prev) => prev.filter((p) => p.id !== id));
    } catch (error) {
      console.error(error);
      alert("Error eliminando padre");
    }
  };

  return (
    <SchoolLayout>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h2>Lista de Padres</h2>

            <button
              onClick={() => navigate("/padreform")}
              className={styles.createBtn}
            >
              + Nuevo Padre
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
                  <th>Direccion</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {padres.map((padre) => (
                  <tr key={padre.id}>
                    <td>{padre.nombre}</td>
                    <td>{padre.telefono}</td>
                    <td>{padre.direccion}</td>
                    <td className={styles.actions}>
                      <button
                        onClick={() =>
                          navigate(`/padreform/${padre.id}`)
                        }
                        className={styles.editBtn}
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => handleDelete(Number(padre.id))}
                        className={styles.deleteBtn}
                      >
                        Desactivar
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