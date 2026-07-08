import { useState } from 'react';
import './App.css';

const API_BASE_URL = 'https://0q7gihbwo9.execute-api.us-west-2.amazonaws.com';

function App() {
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');

  const [usuarioIdBuscar, setUsuarioIdBuscar] = useState('u001');
  const [cursoIdBuscar, setCursoIdBuscar] = useState('c001');
  const [inscripcionIdBuscar, setInscripcionIdBuscar] = useState('i001');

  const [usuario, setUsuario] = useState(null);
  const [curso, setCurso] = useState(null);
  const [inscripcion, setInscripcion] = useState(null);

  const [nuevoUsuario, setNuevoUsuario] = useState({
    usuarioId: '',
    nombre: '',
    email: '',
    nuevo: true
  });

  const [nuevoCurso, setNuevoCurso] = useState({
    cursoId: '',
    titulo: '',
    descripcion: '',
    duracion: ''
  });

  const [nuevaInscripcion, setNuevaInscripcion] = useState({
    inscripcionId: '',
    usuarioId: '',
    cursoId: '',
    estado: 'Solicitada'
  });

  const limpiarMensajes = () => {
    setMensaje('');
    setError('');
  };

  const consultar = async (endpoint, setter) => {
    limpiarMensajes();

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'No se encontró información.');
        setter(null);
        return;
      }

      setter(data);
      setMensaje('Consulta realizada correctamente.');
    } catch (err) {
      setError('No se pudo conectar con la API.');
    }
  };

  const crear = async (endpoint, body, limpiarFormulario) => {
    limpiarMensajes();

    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'No se pudo crear el registro.');
        return;
      }

      setMensaje(data.message || 'Registro creado correctamente.');
      limpiarFormulario();
    } catch (err) {
      setError('No se pudo conectar con la API.');
    }
  };

  const consultarUsuario = () => {
    consultar(`/usuarios/${usuarioIdBuscar}`, setUsuario);
  };

  const consultarCurso = () => {
    consultar(`/cursos/${cursoIdBuscar}`, setCurso);
  };

const consultarInscripcion = async () => {
  limpiarMensajes();

  try {
    const inscripcionResponse = await fetch(
      `${API_BASE_URL}/inscripciones/${inscripcionIdBuscar}`
    );

    const inscripcionData = await inscripcionResponse.json();

    if (!inscripcionResponse.ok) {
      setError(inscripcionData.error || 'No se encontró la inscripción.');
      setInscripcion(null);
      return;
    }

    let usuarioData = null;
    let cursoData = null;

    try {
      const usuarioResponse = await fetch(
        `${API_BASE_URL}/usuarios/${inscripcionData.usuarioId}`
      );

      if (usuarioResponse.ok) {
        usuarioData = await usuarioResponse.json();
      }
    } catch (err) {
      usuarioData = null;
    }

    try {
      const cursoResponse = await fetch(
        `${API_BASE_URL}/cursos/${inscripcionData.cursoId}`
      );

      if (cursoResponse.ok) {
        cursoData = await cursoResponse.json();
      }
    } catch (err) {
      cursoData = null;
    }

    setInscripcion({
      ...inscripcionData,
      usuarioNombre: usuarioData?.nombre || 'Usuario no encontrado',
      cursoTitulo: cursoData?.titulo || 'Curso no encontrado'
    });

    setMensaje('Consulta realizada correctamente.');
  } catch (err) {
    setError('No se pudo conectar con la API.');
  }
};

  const crearUsuario = (event) => {
    event.preventDefault();

    crear('/usuarios', nuevoUsuario, () => {
      setNuevoUsuario({
        usuarioId: '',
        nombre: '',
        email: '',
        nuevo: true
      });
    });
  };

  const crearCurso = (event) => {
    event.preventDefault();

    crear('/cursos', nuevoCurso, () => {
      setNuevoCurso({
        cursoId: '',
        titulo: '',
        descripcion: '',
        duracion: ''
      });
    });
  };

  const crearInscripcion = (event) => {
    event.preventDefault();

    crear('/inscripciones', nuevaInscripcion, () => {
      setNuevaInscripcion({
        inscripcionId: '',
        usuarioId: '',
        cursoId: '',
        estado: 'Solicitada'
      });
    });
  };

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="eyebrow">Laboratorio 11 - AWS Serverless</p>
          <h1>Panel Administrativo de Inscripción de Cursos</h1>
          <p>
            Aplicación web conectada a microservicios independientes usando
            AWS Amplify, API Gateway, Lambda y DynamoDB.
          </p>
        </div>
      </header>

      {mensaje && <div className="alert success">{mensaje}</div>}
      {error && <div className="alert error">{error}</div>}

      <main className="dashboard">
        <section className="module">
          <div className="module-header">
            <h2>Usuarios</h2>
            <span>UsuariosService</span>
          </div>

          <div className="two-columns">
            <div className="panel">
              <h3>Consultar usuario</h3>

              <div className="input-row">
                <input
                  value={usuarioIdBuscar}
                  onChange={(e) => setUsuarioIdBuscar(e.target.value)}
                  placeholder="Ejemplo: u001"
                />
                <button onClick={consultarUsuario}>Buscar</button>
              </div>

              {usuario && (
                <table>
                  <tbody>
                    <tr>
                      <th>ID</th>
                      <td>{usuario.usuarioId}</td>
                    </tr>
                    <tr>
                      <th>Nombre</th>
                      <td>{usuario.nombre}</td>
                    </tr>
                    <tr>
                      <th>Email</th>
                      <td>{usuario.email}</td>
                    </tr>
                    <tr>
                      <th>Usuario nuevo</th>
                      <td>{usuario.nuevo ? 'Sí' : 'No'}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            <div className="panel">
              <h3>Crear usuario</h3>

              <form onSubmit={crearUsuario}>
                <input
                  required
                  value={nuevoUsuario.usuarioId}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, usuarioId: e.target.value })
                  }
                  placeholder="usuarioId, ejemplo: u003"
                />

                <input
                  required
                  value={nuevoUsuario.nombre}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, nombre: e.target.value })
                  }
                  placeholder="Nombre"
                />

                <input
                  required
                  type="email"
                  value={nuevoUsuario.email}
                  onChange={(e) =>
                    setNuevoUsuario({ ...nuevoUsuario, email: e.target.value })
                  }
                  placeholder="Correo electrónico"
                />

                <select
                  value={nuevoUsuario.nuevo ? 'true' : 'false'}
                  onChange={(e) =>
                    setNuevoUsuario({
                      ...nuevoUsuario,
                      nuevo: e.target.value === 'true'
                    })
                  }
                >
                  <option value="true">Usuario nuevo</option>
                  <option value="false">Usuario existente</option>
                </select>

                <button type="submit">Crear usuario</button>
              </form>
            </div>
          </div>
        </section>

        <section className="module">
          <div className="module-header">
            <h2>Cursos</h2>
            <span>CursosService</span>
          </div>

          <div className="two-columns">
            <div className="panel">
              <h3>Consultar curso</h3>

              <div className="input-row">
                <input
                  value={cursoIdBuscar}
                  onChange={(e) => setCursoIdBuscar(e.target.value)}
                  placeholder="Ejemplo: c001"
                />
                <button onClick={consultarCurso}>Buscar</button>
              </div>

              {curso && (
                <table>
                  <tbody>
                    <tr>
                      <th>ID</th>
                      <td>{curso.cursoId}</td>
                    </tr>
                    <tr>
                      <th>Título</th>
                      <td>{curso.titulo}</td>
                    </tr>
                    <tr>
                      <th>Descripción</th>
                      <td>{curso.descripcion}</td>
                    </tr>
                    <tr>
                      <th>Duración</th>
                      <td>{curso.duracion}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            <div className="panel">
              <h3>Crear curso</h3>

              <form onSubmit={crearCurso}>
                <input
                  required
                  value={nuevoCurso.cursoId}
                  onChange={(e) =>
                    setNuevoCurso({ ...nuevoCurso, cursoId: e.target.value })
                  }
                  placeholder="cursoId, ejemplo: c003"
                />

                <input
                  required
                  value={nuevoCurso.titulo}
                  onChange={(e) =>
                    setNuevoCurso({ ...nuevoCurso, titulo: e.target.value })
                  }
                  placeholder="Título del curso"
                />

                <textarea
                  required
                  value={nuevoCurso.descripcion}
                  onChange={(e) =>
                    setNuevoCurso({ ...nuevoCurso, descripcion: e.target.value })
                  }
                  placeholder="Descripción"
                />

                <input
                  value={nuevoCurso.duracion}
                  onChange={(e) =>
                    setNuevoCurso({ ...nuevoCurso, duracion: e.target.value })
                  }
                  placeholder="Duración, ejemplo: 4 semanas"
                />

                <button type="submit">Crear curso</button>
              </form>
            </div>
          </div>
        </section>

        <section className="module">
          <div className="module-header">
            <h2>Inscripciones</h2>
            <span>InscripcionesService</span>
          </div>

          <div className="two-columns">
            <div className="panel">
              <h3>Consultar inscripción</h3>

              <div className="input-row">
                <input
                  value={inscripcionIdBuscar}
                  onChange={(e) => setInscripcionIdBuscar(e.target.value)}
                  placeholder="Ejemplo: i001"
                />
                <button onClick={consultarInscripcion}>Buscar</button>
              </div>

              {inscripcion && (
                <table>
                  <tbody>
                    <tr>
                      <th>ID</th>
                      <td>{inscripcion.inscripcionId}</td>
                    </tr>
                    <tr>
                      <th>Usuario</th>
                      <td>
                        {inscripcion.usuarioId} - {inscripcion.usuarioNombre}
                      </td>
                    </tr>
                    <tr>
                      <th>Curso</th>
                      <td>
                        {inscripcion.cursoId} - {inscripcion.cursoTitulo}
                      </td>
                    </tr>
                    <tr>
                      <th>Estado</th>
                      <td>{inscripcion.estado}</td>
                    </tr>
                  </tbody>
                </table>
              )}
            </div>

            <div className="panel">
              <h3>Crear inscripción</h3>

              <form onSubmit={crearInscripcion}>
                <input
                  required
                  value={nuevaInscripcion.inscripcionId}
                  onChange={(e) =>
                    setNuevaInscripcion({
                      ...nuevaInscripcion,
                      inscripcionId: e.target.value
                    })
                  }
                  placeholder="inscripcionId, ejemplo: i003"
                />

                <input
                  required
                  value={nuevaInscripcion.usuarioId}
                  onChange={(e) =>
                    setNuevaInscripcion({
                      ...nuevaInscripcion,
                      usuarioId: e.target.value
                    })
                  }
                  placeholder="usuarioId, ejemplo: u003"
                />

                <input
                  required
                  value={nuevaInscripcion.cursoId}
                  onChange={(e) =>
                    setNuevaInscripcion({
                      ...nuevaInscripcion,
                      cursoId: e.target.value
                    })
                  }
                  placeholder="cursoId, ejemplo: c003"
                />

                <select
                  value={nuevaInscripcion.estado}
                  onChange={(e) =>
                    setNuevaInscripcion({
                      ...nuevaInscripcion,
                      estado: e.target.value
                    })
                  }
                >
                  <option value="Solicitada">Solicitada</option>
                  <option value="Confirmada">Confirmada</option>
                  <option value="Pendiente">Pendiente</option>
                  <option value="Cancelada">Cancelada</option>
                </select>

                <button type="submit">Crear inscripción</button>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;