import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('shyed.falcon@buenosaires.gob.ar');
  const [password, setPassword] = useState('••••••••');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login();
    navigate('/');
  };

  return (
    <div className="login-wrap">
      <div className="login-bg" style={{ backgroundImage: "url('https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Colegio_Nacional_Buenos_Aires.jpg/1920px-Colegio_Nacional_Buenos_Aires.jpg')" }} />
      <div className="login-bg-overlay" />
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="logo">
          <img src="/logo-ba-mark.webp" alt="Buenos Aires" />
        </div>
        <h1>Sistema Presente</h1>
        <p>Panel de seguimiento — Gobierno de la Ciudad de Buenos Aires</p>

        <div className="field" style={{ marginTop: 24, textAlign: 'left' }}>
          <label htmlFor="email">Email institucional</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="field" style={{ textAlign: 'left' }}>
          <label htmlFor="password">Contraseña</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button type="submit" className="btn btn-dark">Ingresar</button>
        <p style={{ marginTop: 16, fontSize: '.74rem' }}>Demo — el ingreso no valida credenciales reales.</p>
      </form>
    </div>
  );
}
