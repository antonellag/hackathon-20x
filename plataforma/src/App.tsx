import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppShell } from './layout/AppShell';
import { Login } from './pages/Login';
import { Home } from './pages/Home';
import { Escuelas } from './pages/Escuelas';
import { EscuelaDetalle } from './pages/EscuelaDetalle';
import { AlumnoDetalle } from './pages/AlumnoDetalle';
import { MisCasos } from './pages/MisCasos';
import type { ReactNode } from 'react';

function Protected({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <AppShell>{children}</AppShell>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Protected><Home /></Protected>} />
      <Route path="/mis-casos" element={<Protected><MisCasos /></Protected>} />
      <Route path="/escuelas" element={<Protected><Escuelas /></Protected>} />
      <Route path="/escuelas/:schoolId" element={<Protected><EscuelaDetalle /></Protected>} />
      <Route path="/escuelas/:schoolId/alumnos/:studentId" element={<Protected><AlumnoDetalle /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </AuthProvider>
  );
}

export default App;
