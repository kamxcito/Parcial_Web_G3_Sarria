# Parcial Web Final

Proyecto local React + Vite + Firestore basado en Class17_reactV7_FireBaseII.
La configuración de Firebase se copió de 1_Proyecto_Final.

## Ejecutar

Desde esta carpeta: `npm.cmd install` y después `npm.cmd run dev`.
Compilación: `npm.cmd run build`.

## Componentes y datos

- `App.jsx`: lee `materias` con onSnapshot dentro de useEffect y comparte los datos mediante props.
- `Escritura`: carga asignaturas y monitores desde las materias existentes. Los monitores se filtran por asignatura. Guarda mediante addDoc en `asistencias`, con ID automático y validación de campos.
- `Consulta`: muestra todos los atributos de cada materia. Al seleccionarla escucha `asistencias` y muestra las coincidencias exactas de asignatura y monitor. Las suscripciones se cancelan al cambiar la selección o desmontar los componentes.
- `Firebase/records.js`: contiene createRecord y subscribeToRecords.

Los documentos de `materias` deben contener `asignatura` y `monitor` como strings.
Cada asistencia nueva contiene: asignatura (string), monitor (string), estudiante (string), semestre (entero positivo) y fechaRegistro (string AAAA-MM-DD).

No se crean materias de ejemplo ni se sobrescriben documentos existentes. La única escritura ocurre al enviar el formulario. No se incluye autenticación ni se modifican las reglas: el Firebase existente debe permitir las lecturas y escrituras necesarias.

La relación entre colecciones usa asignatura y monitor porque no se especificó un ID de materia en asistencias. Materias con la misma pareja de valores compartirán el listado. Para esta base se escucha la colección de asistencias y se filtra en el cliente.

## Navegación

React Router utiliza Link para abrir `/materias/:materiaId/asistentes`. La página carga la materia por ID y escucha únicamente las asistencias de su asignatura y monitor. Incluye un enlace de regreso y estados de carga, error y materia no encontrada. Al desplegar, el servidor debe redirigir las rutas de la aplicación a index.html para permitir enlaces directos.
