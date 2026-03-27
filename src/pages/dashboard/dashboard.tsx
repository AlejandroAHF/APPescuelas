import React, { useEffect, useState } from "react";
import {
  GoogleMap,
  Marker,
  useLoadScript,
  InfoWindow
} from "@react-google-maps/api";

import { SchoolLayout } from "../../layout/schoolayout";
import { getSchool } from "../../services/schoolService";
import { getAlumno } from "../../services/alumnoService";

import type { Alumno } from "../../types/alumno";
import type { School } from "../../types/school";

const mapContainerStyle = {
  width: "100%",
  height: "500px",
};

export const DashboardMap = () => {

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "TU_API_KEY"
  });

  const [schools, setSchools] = useState<School[]>([]);
  const [alumnos, setAlumnos] = useState<Alumno[]>([]);

  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);
  const [selectedAlumno, setSelectedAlumno] = useState<Alumno | null>(null);

  useEffect(() => {

    const fetchData = async () => {

      const schoolData = await getSchool();
      const alumnosData = await getAlumno();

      setSchools(schoolData);
      setAlumnos(alumnosData);
    };

    fetchData();

  }, []);

  if (!isLoaded) return <div>Cargando mapa...</div>;

  return (
    <SchoolLayout>

      <h2>Mapa</h2>

      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={
          schools.length > 0
            ? { lat: Number(schools[0].latitude), lng: Number(schools[0].longitude) }
            : { lat: 13.6929, lng: -89.2182 } // San Salvador por defecto
        }
        zoom={14}
      >

        {/* MARCADORES DE ESCUELAS */}
        {schools.map((school) => (

          <Marker
            key={school.id}
            position={{
              lat: Number(school.latitude),
              lng: Number(school.longitude)
            }}

            icon={{
              url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
            }}

            onClick={() => {
              setSelectedSchool(school);
              setSelectedAlumno(null);
            }}
          />

        ))}

        {/* MARCADORES DE ALUMNOS */}
        {alumnos.map((alumno) => (

          <Marker
            key={alumno.id}
            position={{
              lat: Number(alumno.latitude),
              lng: Number(alumno.longitude)
            }}

            icon={{
              url: "http://maps.google.com/mapfiles/ms/icons/red-dot.png"
            }}

            onClick={() => {
              setSelectedAlumno(alumno);
              setSelectedSchool(null);
            }}
          />

        ))}

        {/* 🪟 INFO WINDOW ESCUELA */}
        {selectedSchool && (

          <InfoWindow
            position={{
              lat: Number(selectedSchool.latitude),
              lng: Number(selectedSchool.longitude)
            }}
            onCloseClick={() => setSelectedSchool(null)}
          >

            <div>
              <h3>Escuela</h3>
              <p><b>Nombre:</b> {selectedSchool.nombre}</p>
              <p><b>Dirección:</b> {selectedSchool.direccion}</p>
            </div>

          </InfoWindow>

        )}

        {/* 🪟 INFO WINDOW ALUMNO */}
        {selectedAlumno && (

          <InfoWindow
            position={{
              lat: Number(selectedAlumno.latitude),
              lng: Number(selectedAlumno.longitude)
            }}
            onCloseClick={() => setSelectedAlumno(null)}
          >

            <div>
              <h3>Alumno</h3>
              <p><b>Nombre:</b> {selectedAlumno.nombre_completo}</p>
              <p><b>Email:</b> {selectedAlumno.email}</p>
            </div>

          </InfoWindow>

        )}

      </GoogleMap>

    </SchoolLayout>
  );
};