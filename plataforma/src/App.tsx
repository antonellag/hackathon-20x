import { HashRouter, Route, Routes } from 'react-router-dom';
import { RoleProvider } from './context/RoleContext';
import { AppShell } from './layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Alumnos } from './pages/Alumnos';
import { AlumnoDetalle } from './pages/AlumnoDetalle';
import { Casos } from './pages/Casos';
import { CasoDetalle } from './pages/CasoDetalle';
import { Derivacion } from './pages/Derivacion';
import { Reinsercion } from './pages/Reinsercion';
import { Metricas } from './pages/Metricas';

function App() {
  return (
    <RoleProvider>
      <HashRouter>
        <AppShell>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/alumnos" element={<Alumnos />} />
            <Route path="/alumnos/:id" element={<AlumnoDetalle />} />
            <Route path="/casos" element={<Casos />} />
            <Route path="/casos/:id" element={<CasoDetalle />} />
            <Route path="/derivacion" element={<Derivacion />} />
            <Route path="/reinsercion" element={<Reinsercion />} />
            <Route path="/metricas" element={<Metricas />} />
          </Routes>
        </AppShell>
      </HashRouter>
    </RoleProvider>
  );
}

export default App;
