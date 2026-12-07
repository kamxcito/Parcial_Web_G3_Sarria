import { useRef, useState } from 'react';
import { createRecord } from '../../Firebase/records.js';
import './Escritura.css';

export default function Escritura({ materias, loading, error }) {
  const [asignatura, setAsignatura] = useState('');
  const [monitor, setMonitor] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [saveError, setSaveError] = useState('');
  const submitting = useRef(false);
  const asignaturas = [...new Set(materias.map((item) => item.asignatura)
    .filter((value) => typeof value === 'string' && value.trim()))];
  const monitores = [...new Set(materias.filter((item) => item.asignatura === asignatura)
    .map((item) => item.monitor).filter((value) => typeof value === 'string' && value.trim()))];

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const estudiante = values.get('estudiante').trim();
    const semestre = Number(values.get('semestre'));
    const fechaRegistro = values.get('fechaRegistro');
    setMessage('');
    setSaveError('');
    if (!estudiante || !Number.isInteger(semestre) || semestre < 1 || !fechaRegistro ||
        !materias.some((item) => item.asignatura === asignatura && item.monitor === monitor)) {
      setSaveError('Completa todos los campos y selecciona una asignatura y un monitor válidos.');
      return;
    }
    submitting.current = true;
    setSaving(true);
    try {
      await createRecord({ asignatura, monitor, estudiante, semestre, fechaRegistro });
      form.reset();
      setAsignatura('');
      setMonitor('');
      setMessage('Asistencia guardada correctamente.');
    } catch {
      setSaveError('No se pudo guardar. Revisa tu conexión y los permisos de escritura.');
    } finally {
      submitting.current = false;
      setSaving(false);
    }
  }

  return (
    <section className="escritura-panel" aria-labelledby="escritura-title">
      <p className="eyebrow">REGISTRAR</p>
      <h2 id="escritura-title">Nueva asistencia</h2>
      <p className="section-description">Completa los datos del encuentro académico.</p>
      {loading && <p role="status">Cargando opciones…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && materias.length === 0 && <p>No hay materias disponibles para registrar asistencias.</p>}
      <form className="escritura" onSubmit={handleSubmit} aria-busy={saving}>
        <fieldset disabled={saving || loading || Boolean(error) || materias.length === 0}>
          <label htmlFor="asignatura">Asignatura</label>
          <select id="asignatura" name="asignatura" value={asignatura} onChange={(event) => {
            setAsignatura(event.target.value);
            setMonitor('');
          }} required>
            <option value="">Selecciona una asignatura</option>
            {asignaturas.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <label htmlFor="monitor">Monitor</label>
          <select id="monitor" name="monitor" value={monitor} onChange={(event) => setMonitor(event.target.value)} disabled={!asignatura} required>
            <option value="">Selecciona un monitor</option>
            {monitores.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
          <label htmlFor="estudiante">Estudiante</label>
          <input id="estudiante" name="estudiante" placeholder="Nombre completo del estudiante" autoComplete="name" maxLength={150} required />
          <label htmlFor="semestre">Semestre</label>
          <input id="semestre" name="semestre" type="number" placeholder="Ej. 5" min="1" step="1" required />
          <label htmlFor="fechaRegistro">Fecha de registro</label>
          <input id="fechaRegistro" name="fechaRegistro" type="date" required />
          <button type="submit">{saving ? 'Guardando…' : 'Guardar asistencia'}</button>
        </fieldset>
        <p className="form-note">Todos los campos son obligatorios.</p>
        {message && <p className="success-message" role="status">{message}</p>}
        {saveError && <p role="alert">{saveError}</p>}
      </form>
    </section>
  );
}
