import styles from "./reportes.module.css";
import { downloadEscuelasReport, downloadAlumnosReport } from "../../services/reportService";
import { SchoolLayout } from "../../layout/schoolayout";

export const ReportesPage = () => {

  return (
    <SchoolLayout>
      <div className={styles.container}>

        <h1 className={styles.title}>Reportes del Sistema</h1>

        <div className={styles.grid}>

          <div className={styles.card}>
            <h3>Reporte de Escuelas</h3>
            <p>Descargar listado completo de escuelas registradas.</p>

            <button
              onClick={downloadEscuelasReport}
              className={styles.button}
            >
              Descargar PDF
            </button>
          </div>

          <div className={styles.card}>
            <h3>Reporte de Estudiantes</h3>
            <p>Descargar listado completo de estudiantes.</p>

            <button
              onClick={downloadAlumnosReport}
              className={styles.button}
            >
              Descargar PDF
            </button>
          </div>

        </div>

      </div>
    </SchoolLayout>
  );
};