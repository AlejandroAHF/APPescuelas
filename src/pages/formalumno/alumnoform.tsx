import React, { useEffect, useState } from "react";
import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./alumnoform.module.css";
import { createAlumno, updateAlumno, getAlumnoById } from "../../services/alumnoService";
import { getSchool } from "../../services/schoolService";
import { getGrado } from "../../services/gradoService";
import { getSeccion } from "../../services/seccionService";
import type { School } from "../../types/school";
import type { Grado } from "../../types/grado";
import type { Seccion } from "../../types/seccion";

const mapContainerStyle = {
    width: "100%",
    height: "350px",
};

const defaultCenter = {
    lat: 13.6929,
    lng: -89.2182,
};

export const AlumnoForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { isLoaded } = useLoadScript({
        googleMapsApiKey: "TU_API_KEY",
    });

    const [file, setFile] = useState<File | null>(null);
    const [markerPosition, setMarkerPosition] = useState<{ lat: number; lng: number; } | null>(null);

    const [schools, setSchools] = useState<School[]>([]);
    const [grados, setGrados] = useState<Grado[]>([]);
    const [secciones, setSecciones] = useState<Seccion[]>([]);
    const [schoolSearch, setSchoolSearch] = useState("");

    const [formData, setFormData] = useState({
        nombre_completo: "",
        direccion: "",
        telefono: "",
        email: "",
        genero: "Masculino",
        foto: null as string | File | null,
        latitude: 0,
        longitude: 0,
        id_grado: 0,
        id_seccion: 0,
        id_school: 0,
    });

    // Cargar selects al inicio
    useEffect(() => {
        const fetchSelects = async () => {
            try {
                const [schoolsData, gradosData, seccionesData] = await Promise.all([
                    getSchool(),
                    getGrado(),
                    getSeccion(),
                ]);
                setSchools(schoolsData);
                setGrados(gradosData);
                setSecciones(seccionesData);
            } catch (error) {
                console.error("Error cargando selects:", error);
            }
        };
        fetchSelects();
    }, []);

    // Cargar alumno en edición
    useEffect(() => {
        if (!id || schools.length === 0) return;

        const fetchAlumno = async () => {
            try {
                const alumno = await getAlumnoById(Number(id));
                
                setFormData({
                    nombre_completo: alumno.nombre_completo || "",
                    direccion: alumno.direccion || "",
                    telefono: alumno.telefono || "",
                    email: alumno.email || "",
                    genero: alumno.genero || "Masculino",
                    foto: alumno.foto || null || file,
                    latitude: Number(alumno.latitude) || 0,
                    longitude: Number(alumno.longitude) || 0,
                    id_grado: Number(alumno.id_grado) || 0,
                    id_seccion: Number(alumno.id_seccion) || 0,
                    id_school: Number(alumno.id_school) || 0,
                });

                setMarkerPosition({
                    lat: Number(alumno.latitude),
                    lng: Number(alumno.longitude),
                });

                // Actualizar el texto del buscador de escuelas basándose en el ID cargado
                const currentSchool = schools.find(s => s.id === Number(alumno.id_school));
                if (currentSchool) setSchoolSearch(currentSchool.nombre);

            } catch (error) {
                console.error("Error cargando alumno:", error);
            }
        };

        fetchAlumno();
    }, [id, schools]); // Depende de schools para encontrar el nombre al editar

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: ["id_grado", "id_seccion", "id_school", "latitude", "longitude"].includes(name) 
                     ? Number(value) : value,
        }));
    };

    const handleMapClick = (event: google.maps.MapMouseEvent) => {
        if (!event.latLng) return;
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        setMarkerPosition({ lat, lng });
        setFormData(prev => ({ ...prev, latitude: lat, longitude: lng }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // VALIDACIÓN PREVIA: Evitar enviar ceros si son requeridos
        if (formData.id_school === 0 || formData.id_grado === 0) {
            alert("Por favor seleccione una escuela y un grado.");
            return;
        }

        const data = new FormData();
        
        // CORRECCIÓN: Asegurar que los tipos sean correctos para el Backend
        data.append("nombre_completo", formData.nombre_completo.trim());
        data.append("direccion", formData.direccion);
        data.append("telefono", formData.telefono);
        data.append("email", formData.email);
        data.append("genero", formData.genero);
        
        // Enviar coordenadas como string pero asegurando que no sean undefined
        data.append("latitude", formData.latitude.toString());
        data.append("longitude", formData.longitude.toString());
        
        data.append("id_grado", formData.id_grado.toString());
        data.append("id_seccion", formData.id_seccion.toString());
        data.append("id_school", formData.id_school.toString());

        // Manejo de la FOTO
        if (file) {
            data.append("foto", file);
        }

        try {
            if (id) {
                // Si usas PUT/PATCH en Laravel con FormData, a veces falla. 
                // Truco de Laravel: enviar como POST y agregar el campo _method
                await updateAlumno(Number(id), data);
                alert("Alumno actualizado");
            } else {
                const response = await createAlumno(data);
                console.log('Respuesta Exitosa:', response);
                alert("Alumno creado correctamente");
            }
            navigate("/alumnoslist");
        } catch (error: any) {
            // MEJORA: Ver qué dice exactamente el servidor
            console.error("Error del Servidor:", error.response?.data);
            const serverMessage = error.response?.data?.message;
            const validationErrors = error.response?.data?.errors;
            
            if (validationErrors) {
                // Muestra el primer error de validación encontrado
                const firstError = Object.values(validationErrors)[0];
                alert(`Error de validación: ${firstError}`);
            } else {
                alert(serverMessage || "Error desconocido al guardar");
            }
        }
    };

    const getPreview = () => {
        if (file) return URL.createObjectURL(file);
        if (typeof formData.foto === "string" && formData.foto)
            return `http://127.0.0.1:8000/${formData.foto}`;
        return null;
    };

    const filteredSchools = schools.filter((school) =>
        school.nombre.toLowerCase().includes(schoolSearch.toLowerCase())
    );

    if (!isLoaded) return <div>Cargando mapa...</div>;

    return (
        <div className={styles.container}>
            <div className={styles.card}>
                <h2>{id ? "Editar Alumno" : "Registrar Alumno"}</h2>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.grid}>
                        <input name="nombre_completo" placeholder="Nombre completo" value={formData.nombre_completo} onChange={handleChange} required className={styles.input} />
                        <input name="direccion" placeholder="Dirección" value={formData.direccion} onChange={handleChange} required className={styles.input} />
                        <input name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleChange} required className={styles.input} />
                        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className={styles.input} />

                        <select name="genero" value={formData.genero} onChange={handleChange} required className={styles.input}>
                            <option value="Masculino">Masculino</option>
                            <option value="Femenino">Femenino</option>
                        </select>

                        {/* Buscador de Escuela Corregido */}
                        <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <input
                                list="schools-list"
                                placeholder="Buscar escuela..."
                                value={schoolSearch}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setSchoolSearch(value);
                                    const selected = schools.find(s => s.nombre === value);
                                    if (selected) {
                                        setFormData(prev => ({ ...prev, id_school: Number(selected.id) }));
                                    }
                                }}
                                className={styles.input}
                                required
                            />
                            <datalist id="schools-list">
                                {filteredSchools.map((school) => (
                                    <option key={school.id} value={school.nombre} />
                                ))}
                            </datalist>
                        </div>

                        <select name="id_grado" value={formData.id_grado} onChange={handleChange} required className={styles.input}>
                            <option value="0">Seleccione grado</option>
                            {grados.map((g) => <option key={g.id} value={g.id}>{g.grado}</option>)}
                        </select>

                        <select name="id_seccion" value={formData.id_seccion} onChange={handleChange} required className={styles.input}>
                            <option value="0">Seleccione sección</option>
                            {secciones.map((s) => <option key={s.id} value={s.id}>{s.seccion}</option>)}
                        </select>

                        <input type="file" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className={styles.input} />
                    </div>

                    {getPreview() && (
                        <div style={{ textAlign: 'center', margin: '10px 0' }}>
                            <img src={getPreview()!} alt="Preview" style={{ width: 150, height: 150, objectFit: 'cover', borderRadius: 8 }} />
                        </div>
                    )}

                    <GoogleMap mapContainerStyle={mapContainerStyle} center={markerPosition ?? defaultCenter} zoom={14} onClick={handleMapClick}>
                        {markerPosition && <Marker position={markerPosition} />}
                    </GoogleMap>

                    <button type="submit" className={styles.button}>
                        {id ? "Actualizar Alumno" : "Guardar Alumno"}
                    </button>
                </form>
            </div>
        </div>
    );
};