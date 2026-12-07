import { Link } from 'react-router-dom';
import './Consulta.css';

function displayValue(value) {
  if (value === null || value === undefined) return '—';
  return typeof value === 'object' ? JSON.stringify(value) : String(value);
}

export default function Consulta({ materias, loading, error }) {
  return (
    <section aria-labelledby="consulta-title">
      <p className="eyebrow">EXPLORAR</p>
      <h2 id="consulta-title">Consulta de materias</h2>
      <p className="section-description">Abre una materia para consultar sus asistentes.</p>
      {loading ? <p role="status">Cargando materias…</p> : error ? <p role="alert">{error}</p> : materias.length === 0 ? <p>No hay materias registradas.</p> : (
        <ul className="materias">
          {materias.map((materia) => (
            <li key={materia.id}>
              <Link className="subject-link" to={`/materias/${encodeURIComponent(materia.id)}/asistentes`}>
                <span className="subject-icon" aria-hidden="true">{(materia.asignatura || 'M').slice(0, 1).toUpperCase()}</span>
                <span className="subject-heading"><strong>{materia.asignatura || 'Materia sin asignatura'}</strong><span>{materia.monitor || 'Sin monitor'}</span></span>
                <span className="selection-label">Ver asistentes</span>
              </Link>
              <dl>{Object.entries(materia).filter(([key]) => key !== 'id').map(([key, value]) => (
                <div key={key}><dt>{key}</dt><dd>{displayValue(value)}</dd></div>
              ))}</dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
