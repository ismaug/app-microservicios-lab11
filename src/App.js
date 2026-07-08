import { useState } from 'react';
import './App.css';

const API_BASE_URL = 'https://0q7gihbwo9.execute-api.us-west-2.amazonaws.com';

function App() {
  const [usuario, setUsuario] = useState(null);
  const [curso, setCurso] = useState(null);
  const [inscripcion, setInscripcion] = useState(null);
  const [error, setError] = useState('');

  const consultarUsuario = async () => {
    await consultar(`${API_BASE_URL}/usuarios/u001`, setUsuario);
  };

  const consultarCurso = async () => {
    await consultar(`${API_BASE_URL}/cursos/c001`, setCurso);
  };

  const consultarInscripcion = async () => {
    await consultar(`${API_BASE_URL}/inscripciones/i001`, setInscripcion);
  };

  const consultar = async (url, setter) => {
    setError('');

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Ocurrió un error al consultar la API');
        return;
      }

      setter(data);
    } catch (err) {
      setError('No se pudo conectar con la API');
    }
  };

  return (
    <div className="container">
      <h1>Aplicación de Inscripción de Cursos</h1>

      <p className="description">
        Aplicación web serverless desarrollada con AWS Amplify, API Gateway,
        AWS Lambda y DynamoDB.
      </p>

      <div className="grid">
        <section className="card">
          <h2>UsuariosService</h2>
          <p>Consulta información de un usuario registrado.</p>
          <button onClick={consultarUsuario}>Consultar usuario</button>

          {usuario && (
            <pre>{JSON.stringify(usuario, null, 2)}</pre>
          )}
        </section>

        <section className="card">
          <h2>CursosService</h2>
          <p>Consulta información del curso seleccionado.</p>
          <button onClick={consultarCurso}>Consultar curso</button>

          {curso && (
            <pre>{JSON.stringify(curso, null, 2)}</pre>
          )}
        </section>

        <section className="card">
          <h2>InscripcionesService</h2>
          <p>Consulta información de una inscripción.</p>
          <button onClick={consultarInscripcion}>Consultar inscripción</button>

          {inscripcion && (
            <pre>{JSON.stringify(inscripcion, null, 2)}</pre>
          )}
        </section>
      </div>

      {error && <p className="error">{error}</p>}
    </div>
  );
}

export default App;