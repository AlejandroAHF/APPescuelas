import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginView } from './pages/login/login';
import { SchoolForm } from './pages/formschool/formschool';
import { DashboardMap } from './pages/dashboard/dashboard';
import UserForm from './pages/userform/userform';
import { SchoolList } from './pages/school/schoollist';
import { UserList } from './pages/userlist/userlist';
import { AlumnoForm } from './pages/formalumno/alumnoform';
import AlumnosList from './pages/alumnolist/alumnolist';
import { PadreForm } from './pages/padresform/padresform';
import { PadresList } from './pages/padreslist/padreslist';
import { ReportesPage } from './pages/reportes/reportes';

// Imagina que obtienes esto de tu estado global o Context
/* const user = { 
    tipo_usuario: localStorage.getItem('user_role') || '' 
}; */

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/login" element={<LoginView />} />
        <Route path="/dashboard" element={<DashboardMap/>} />
        <Route path="/alumnoform" element={<AlumnoForm/>}/>
        <Route path="/alumnoform/:id" element={<AlumnoForm/>}/>
        <Route path="/alumnoslist" element={<AlumnosList/>}/>
        <Route path="/padreform" element={<PadreForm/>}/>
        <Route path="/padreform/:id" element={<PadreForm/>}/>
        <Route path="/padreslist" element={<PadresList/>}/>
        <Route path="/reportes" element={<ReportesPage />} />

        {/* Rutas SOLO para ADMINISTRADOR */}
        <Route>
          <Route path="/formschool" element={<SchoolForm/>} />
          <Route path="/formschool/:id" element={<SchoolForm/>} />
          <Route path="/schoollist" element={<SchoolList/>} />
          <Route path="/usuariosform" element={<UserForm/>} />
          <Route path="/usuarioslist" element={<UserList />} />
          <Route path="/usuariosform/:id" element={<UserForm />} />
          <Route path="/configurar-escuela" element={<div>Configuración Escuela</div>} />
        </Route>

        {/* Redirección por defecto */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;