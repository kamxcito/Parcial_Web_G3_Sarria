import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import { db } from '../../Firebase/config.js';
import '../Consulta/Consulta.css';

export default function Asistentes() {
  const { materiaId } = useParams();
  const [materia, setMateria] = useState(null);
  const [asistencias, setAsistencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [loadingList, setLoadingList] = useState(true);
  const [listError, setListError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    setMateria(null);
    return onSnapshot(doc(db, 'materias', materiaId), (snapshot) => {
      setMateria(snapshot.exists() ? snapshot.data() : null);
      setLoading(false);
    }, () => {
      setError('No se pudo cargar la materia. Revisa tu conexión y los permisos de lectura.');
      setLoading(false);
    });
  }, [materiaId]);

  useEffect(() => {
    setAsistencias([]);
    setListError('');
    setLoadingList(true);
    if (!materia) return;
    if (typeof materia.asignatura !== 'string' || typeof materia.monitor !== 'string') {
      setListError('La materia no tiene una asignatura y un monitor válidos.');
      setLoadingList(false);
      return;
    }
    const matches = query(collection(db, 'asistencias'),
      where('asignatura', '==', materia.asignatura), where('monitor', '==', materia.monitor));
    return onSnapshot(matches, (snapshot) => {
      setAsistencias(snapshot.docs.map((item) => ({ ...item.data(), id: item.id })));
      setLoadingList(false);
    }, () => {
      setListError('No se pudieron cargar los asistentes. Revisa tu conexión y los permisos de lectura.');
      setLoadingList(false);
    });
  }, [materia]);

  return (
    <main className="app attendance-page">
      <Link className="back-link" to="/">Volver a las materias</Link>
      {loading ? <p role="status">Cargando materia…</p> : error ? <p role="alert">{error}</p> : !materia ? <h1>Materia no encontrada</h1> : (
        <>
          <header className="hero"><div><p className="eyebrow">LISTADO DE ASISTENTES</p><h1>{materia.asignatura}</h1><p>Monitor: {materia.monitor}</p></div></header>
          <section className="attendance-panel" aria-labelledby="attendance-title" aria-busy={loadingList}>
            <h2 id="attendance-title">Asistentes</h2>
            {loadingList ? <p role="status">Cargando asistentes…</p> : listError ? <p role="alert">{listError}</p> : asistencias.length === 0 ? <p>No hay asistencias registradas para esta materia y monitor.</p> : (
              <div className="table-scroll"><table>
                <caption>{asistencias.length} asistencia(s) registrada(s)</caption>
                <thead><tr><th scope="col">Estudiante</th><th scope="col">Semestre</th><th scope="col">Fecha de registro</th></tr></thead>
                <tbody>{asistencias.map((item) => <tr key={item.id}><td>{item.estudiante ?? '—'}</td><td>{item.semestre ?? '—'}</td><td>{item.fechaRegistro ?? '—'}</td></tr>)}</tbody>
              </table></div>
            )}
          </section>
        </>
      )}
    </main>
  );
}
