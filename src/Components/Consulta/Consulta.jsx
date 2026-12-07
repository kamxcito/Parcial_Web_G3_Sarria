import { useEffect, useState } from 'react';
import { subscribeToRecords } from '../../Firebase/records.js';
import './Consulta.css';

function displayValue(value) {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'object') return JSON.stringify(value);
  return String(value);
}

export default function Consulta({ materias, loading, error }) {
  const [selectedId, setSelectedId] = useState(null);
  const [asistencias, setAsistencias] = useState([]);
  const [loadingAttendance, setLoadingAttendance] = useState(false);
  const [attendanceError, setAttendanceError] = useState('');
  const selected = materias.find((item) => item.id === selectedId);

  useEffect(() => {
    if (!selected) return;
    setLoadingAttendance(true);
    setAttendanceError('');
    setAsistencias([]);
    return subscribeToRecords('asistencias', (items) => {
      setAsistencias(items.filter((item) => item.asignatura === selected.asignatura && item.monitor === selected.monitor));
      setLoadingAttendance(false);
    }, () => {
      setAttendanceError('No se pudieron cargar las asistencias. Revisa la conexión y los permisos de lectura.');
      setLoadingAttendance(false);
    });
  }, [selected]);

  return (
    <section aria-labelledby="consulta-title">
      <p className="eyebrow">EXPLORAR</p>
      <h2 id="consulta-title">Consulta de materias</h2>
      <p className="section-description">Selecciona una materia para consultar sus asistentes.</p>
      {loading ? <p role="status">Cargando materias…</p> : error ? <p role="alert">{error}</p> : (
        materias.length === 0 ? <p>No hay materias registradas.</p> : (
          <ul className="materias">
            {materias.map((materia) => (
              <li key={materia.id}>
                <button type="button" aria-pressed={selectedId === materia.id} onClick={() => setSelectedId(materia.id)}>
                  <span className="subject-icon" aria-hidden="true">{(materia.asignatura || 'M').slice(0, 1).toUpperCase()}</span>
                  <span className="subject-heading"><strong>{materia.asignatura || 'Materia sin asignatura'}</strong><span>{materia.monitor || 'Sin monitor'}</span></span>
                  <span className="selection-label">{selectedId === materia.id ? 'Seleccionada' : 'Ver asistentes'}</span>
                </button>
                <dl>{Object.entries(materia).filter(([key]) => key !== 'id').map(([key, value]) => (
                  <div key={key}><dt>{key}</dt><dd>{displayValue(value)}</dd></div>
                ))}</dl>
              </li>
            ))}
          </ul>
        )
      )}
      {!selected && !loading && !error && materias.length > 0 && <div className="selection-empty"><span aria-hidden="true">◎</span><p>Tu próxima consulta empieza aquí.</p><small>Elige una materia para ver su registro de asistencias.</small></div>}
      {selected && (
        <div className="asistentes" aria-busy={loadingAttendance}>
          <h3>Asistentes: {selected.asignatura} · {selected.monitor}</h3>
          {loadingAttendance ? <p role="status">Cargando asistentes…</p> : attendanceError ? <p role="alert">{attendanceError}</p> : (
            asistencias.length === 0 ? <p>No hay asistencias registradas para esta materia y monitor.</p> : (
              <div className="table-scroll"><table>
                <caption>{asistencias.length} asistencia(s) registrada(s)</caption>
                <thead><tr>{['Asignatura', 'Monitor', 'Estudiante', 'Semestre', 'Fecha de registro'].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
                <tbody>{asistencias.map((item) => <tr key={item.id}>
                  {['asignatura', 'monitor', 'estudiante', 'semestre', 'fechaRegistro'].map((key) => <td key={key}>{displayValue(item[key])}</td>)}
                </tr>)}</tbody>
              </table></div>
            )
          )}
        </div>
      )}
    </section>
  );
}
