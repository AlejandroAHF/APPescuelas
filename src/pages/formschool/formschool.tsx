import React, { useEffect, useState } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./formschool.module.css";

import {
  createSchool,
  getSchoolById,
  updateSchool,
} from "../../services/schoolService";
import { getUsers } from "../../services/usuarioService";

import type { School } from "../../types/school";
import type { User } from "../../types/usuario";

const mapContainerStyle = {
  width: "100%",
  height: "350px",
};

const defaultCenter = {
  lat: 13.6929,
  lng: -89.2182,
};

export const SchoolForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "TU_API_KEY",
  });

  const [users, setUsers] = useState<User[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const [formData, setFormData] = useState<School>({
    nombre: "",
    direccion: "",
    email: "",
    foto: null,
    latitude: 0,
    longitude: 0,
    id_usuario: 0,
  });

  const [markerPosition, setMarkerPosition] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Cargar usuarios
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error("Error cargando usuarios", error);
      }
    };

    fetchUsers();
  }, []);

  // Cargar escuela en modo edición
  useEffect(() => {
    if (!id) return;

    const fetchSchool = async () => {
      try {
        const school = await getSchoolById(Number(id));

        setFormData({
          nombre: school.nombre || "",
          direccion: school.direccion || "",
          email: school.email || "",
          foto: school.foto || null,
          latitude: Number(school.latitude) || 0,
          longitude: Number(school.longitude) || 0,
          id_usuario: Number(school.id_usuario) || 0,
          activo: school.activo ?? true,
        });

        setMarkerPosition({
          lat: Number(school.latitude),
          lng: Number(school.longitude),
        });
      } catch (error) {
        console.error("Error cargando escuela", error);
      }
    };

    fetchSchool();
  }, [id]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "id_usuario" ? Number(value) : value,
    }));
  };

  const handleMapClick = (event: google.maps.MapMouseEvent) => {
    if (!event.latLng) return;

    const lat = event.latLng.lat();
    const lng = event.latLng.lng();

    setMarkerPosition({ lat, lng });

    setFormData((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();

    data.append("nombre", formData.nombre);
    data.append("direccion", formData.direccion);
    data.append("email", formData.email);
    data.append("latitude", String(formData.latitude));
    data.append("longitude", String(formData.longitude));
    data.append("id_usuario", String(formData.id_usuario));

    // SOLO enviar imagen si el usuario seleccionó una nueva
    if (file) {
      data.append("foto", file);
    }

    try {
      if (id) {
        await updateSchool(Number(id), data);
        alert("Escuela actualizada correctamente");
      } else {
        await createSchool(data);
        alert("Escuela creada correctamente");
      }

      navigate("/schoollist");
    } catch (error: any) {
      console.error("Error backend:", error.response?.data);
      alert(error.response?.data?.message || "Error al guardar");
    }
  };

  // Vista previa correcta
  const getImagePreview = () => {
    if (file) {
      return URL.createObjectURL(file);
    }

    if (typeof formData.foto === "string") {
      return `http://127.0.0.1:8000/${formData.foto}`;
    }

    return null;
  };

  if (!isLoaded) return <div>Cargando mapa...</div>;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>
          {id ? "Editar Escuela" : "Registrar Escuela"}
        </h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.grid}>
            <input
              type="text"
              name="nombre"
              placeholder="Nombre de la escuela"
              value={formData.nombre}
              onChange={handleChange}
              required
              className={styles.input}
            />

            <input
              type="text"
              name="direccion"
              placeholder="Dirección"
              value={formData.direccion}
              onChange={handleChange}
              className={styles.input}
            />

            <input
              type="email"
              name="email"
              placeholder="Correo electrónico"
              value={formData.email}
              onChange={handleChange}
              className={styles.input}
            />

            <select
              name="id_usuario"
              value={formData.id_usuario}
              onChange={handleChange}
              required
              className={styles.input}
            >
              <option value="">Seleccionar usuario</option>
              {users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.nombre}
                </option>
              ))}
            </select>

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setFile(e.target.files?.[0] ?? null)
              }
              className={styles.input}
            />
          </div>

          {getImagePreview() && (
            <div style={{ marginTop: "20px" }}>
              <img
                src={getImagePreview()!}
                alt="Preview"
                style={{
                  width: "25rem",
                  borderRadius: "10px",
                }}
              />
            </div>
          )}

          <h3 className={styles.subtitle}>
            Seleccionar ubicación en el mapa
          </h3>

          <GoogleMap
            mapContainerStyle={mapContainerStyle}
            center={markerPosition ?? defaultCenter}
            zoom={14}
            onClick={handleMapClick}
          >
            {markerPosition && (
              <Marker position={markerPosition} />
            )}
          </GoogleMap>

          <div className={styles.coords}>
            <span>Latitud: {formData.latitude}</span>
            <span>Longitud: {formData.longitude}</span>
          </div>

          <button type="submit" className={styles.button}>
            {id ? "Actualizar Escuela" : "Guardar Escuela"}
          </button>
        </form>
      </div>
    </div>
  );
};