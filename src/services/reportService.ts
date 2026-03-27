import api from "../api/axios";

export const downloadEscuelasReport = async () => {
  const response = await api.get("/reportes/escuelas", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "reporte_escuelas.pdf");

  document.body.appendChild(link);
  link.click();
  link.remove();
};

export const downloadAlumnosReport = async () => {
  const response = await api.get("/reportes/alumnos", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "reporte_alumnos.pdf");

  document.body.appendChild(link);
  link.click();
  link.remove();
};