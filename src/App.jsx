import { useEffect, useState } from 'react';
import Escritura from './Components/Escritura/Escritura.jsx';
import Consulta from './Components/Consulta/Consulta.jsx';
import { subscribeToRecords } from './Firebase/records.js';
import './App.css';
import { Link, Route, Routes } from 'react-router-dom';
import Asistentes from './Components/Asistentes/Asistentes.jsx';

export default function App() {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => subscribeToRecords('materias', (items) => {
    setMaterias(items);
    setLoading(false);
    setError('');
  }, () => {
    setError('No se pudieron cargar las materias. Revisa tu conexión y los permisos de Firebase.');
    setLoading(false);
  }), []);

  return (
    <Routes>
    <Route path="/materias/:materiaId/asistentes" element={<Asistentes />} />
    <Route path="/" element={
    <main className="app">
      <nav className="topbar" aria-label="Identidad del sitio"><a className="brand" href="#"><span className="brand-mark">a.</span> Aula <span>/ Monitorías</span></a><span className="workspace-label">Espacio académico</span></nav>
      <header className="hero"><div><p className="eyebrow">GESTIÓN ACADÉMICA</p><h1>Cada asistencia cuenta.</h1><p>Un espacio para registrar encuentros, consultar materias y acompañar el aprendizaje.</p></div><div className="hero-stat"><strong>{loading || error ? '—' : String(materias.length).padStart(2, '0')}</strong><span>Materias disponibles</span></div></header>
      <div className="dashboard">
      <Escritura materias={materias} loading={loading} error={error} />
      <Consulta materias={materias} loading={loading} error={error} />
      </div>
      <footer><span>Aula / Registro de asistencias</span><span>El aprendizaje empieza con estar presente.</span></footer>
    </main>
    } />
    <Route path="*" element={<main className="app"><h1>Página no encontrada</h1><Link to="/">Volver a las materias</Link></main>} />
    </Routes>
  );
}
