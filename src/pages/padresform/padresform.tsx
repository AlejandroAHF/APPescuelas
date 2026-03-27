import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./padresform.module.css";

import { getAlumno } from "../../services/alumnoService";
import { createPadre, updatePadre, getPadreById } from "../../services/padreService";
import { createPadreAlumno, updatePadreAlumno } from "../../services/padrealumnoService";

import type { Alumno } from "../../types/alumno";

type FormDataType = {
  nombre: string;
  direccion: string;
  telefono: string;
  parentesco: string;
  id_alumno: number;
};

export const PadreForm = () => {
  const { id } = useParams(); // ID del padre desde la URL
  const navigate = useNavigate();

  const [alumnos, setAlumnos] = useState<Alumno[]>([]);
  const [alumnoSearch, setAlumnoSearch] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState<FormDataType>({
    nombre: "",
    direccion: "",
    telefono: "",
    parentesco: "",
    id_alumno: 0,
  });

  // 1. Cargar alumnos al inicio
  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const data = await getAlumno();
        setAlumnos(data);
      } catch (error) {
        console.error("Error cargando alumnos:", error);
      }
    };
    fetchAlumnos();
  }, []);

  // 2. Cargar datos si es edición (Sincronizado con la lista de alumnos)
  useEffect(() => {
    if (!id || alumnos.length === 0) return;

    const fetchPadre = async () => {
      try {
        const response = await getPadreById(Number(id));
        // Manejo de respuesta flexible (data o directo)
        const padre = (response as any).data || response;

        // Buscamos la primera relación en el array 'alumnos' que devuelve Laravel
        const relacion = padre.alumnos?.[0];

        setFormData({
          nombre: padre.nombre || "",
          direccion: padre.direccion || "",
          telefono: padre.telefono || "",
          parentesco: relacion?.pivot?.parentesco || "",
          id_alumno: relacion?.id || 0,
        });

        // Seteamos el buscador visual
        if (relacion) {
          const alumnoEncontrado = alumnos.find(a => Number(a.id) === Number(relacion.id));
          if (alumnoEncontrado) {
            setAlumnoSearch(alumnoEncontrado.nombre_completo);
          }
        }
      } catch (error) {
        console.error("Error cargando datos del padre:", error);
      }
    };

    fetchPadre();
  }, [id, alumnos]);

  const filteredAlumnos = alumnos.filter((alumno) =>
    alumno.nombre_completo.toLowerCase().includes(alumnoSearch.toLowerCase())
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 3. Envío del Formulario
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validar alumno seleccionado
    const alumnoSeleccionado = alumnos.find(
      (a) => a.nombre_completo.trim() === alumnoSearch.trim()
    );

    if (!alumnoSeleccionado) {
      alert("Por favor, seleccione un alumno válido de la lista.");
      return;
    }

    setIsSubmitting(true);

    try {
      let padreIdFinal: number;

      // --- PARTE 1: PADRE ---
      if (!id) {
        // CREAR
        const response = await createPadre({
          nombre: formData.nombre,
          direccion: formData.direccion,
          telefono: formData.telefono,
        });
        const res = response as any;
        // IMPORTANTE: Aseguramos capturar el ID del nuevo padre
        padreIdFinal = Number(res.id || res.data?.id);
      } else {
        // ACTUALIZAR
        await updatePadre(Number(id), {
          nombre: formData.nombre,
          direccion: formData.direccion,
          telefono: formData.telefono,
        });
        padreIdFinal = Number(id);
      }

      if (!padreIdFinal || isNaN(padreIdFinal)) {
        throw new Error("ID de padre no válido detectado antes de crear relación.");
      }

      // --- PARTE 2: RELACIÓN (Pivote) ---
      const relacionPayload = {
        id_padre: padreIdFinal,
        id_alumno: Number(alumnoSeleccionado.id),
        parentesco: formData.parentesco,
      };

      console.log("Enviando relación al backend:", relacionPayload);

      if (id) {
        // En edición usamos la misma ruta pero el backend hará updateOrCreate
        // Pasamos el ID del padre como referencia para la URL si tu servicio lo requiere
        await updatePadreAlumno(relacionPayload);
      } else {
        await createPadreAlumno(relacionPayload);
      }

      alert(id ? "Datos actualizados" : "Registro completado");
      navigate("/padreslist");

    } catch (error: any) {
      console.error("Error completo:", error);
      const serverMsg = error.response?.data?.message || "Error de integridad en la base de datos.";
      alert(`No se pudo guardar: ${serverMsg}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2>{id ? "Editar Padre / Encargado" : "Registrar Padre / Encargado"}</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.grid}>
            
            {/* Buscador Alumno */}
            <div className={styles.field}>
              <label>Alumno Vinculado:</label>
              <input
                list="alumnos-list"
                placeholder="Buscar alumno..."
                value={alumnoSearch}
                onChange={(e) => setAlumnoSearch(e.target.value)}
                className={styles.input}
                required
              />
              <datalist id="alumnos-list">
                {filteredAlumnos.map((a) => (
                  <option key={a.id} value={a.nombre_completo} />
                ))}
              </datalist>
            </div>

            <input
              name="nombre"
              placeholder="Nombre del Padre"
              value={formData.nombre}
              onChange={handleChange}
              required
              className={styles.input}
            />

            <input
              name="direccion"
              placeholder="Dirección"
              value={formData.direccion}
              onChange={handleChange}
              className={styles.input}
            />

            <input
              name="telefono"
              placeholder="Teléfono"
              value={formData.telefono}
              onChange={handleChange}
              className={styles.input}
            />

            <input
              name="parentesco"
              placeholder="Parentesco (Ej: Madre)"
              value={formData.parentesco}
              onChange={handleChange}
              required
              className={styles.input}
            />
          </div>

          <button type="submit" className={styles.button} disabled={isSubmitting}>
            {isSubmitting ? "Guardando..." : id ? "Actualizar" : "Guardar"}
          </button>
        </form>
      </div>
    </div>
  );
};