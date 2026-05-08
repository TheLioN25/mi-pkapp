function UsuariosView({
  usuarios,
  loading,
  onReload,
  onNuevo,
  onVer,
  onEditar,
  onEliminar,
}) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Gestion de Usuarios</h2>
          <p>
            Consulta, crea, actualiza y elimina registros usando modales.
          </p>
        </div>
        <div className="toolbar">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onReload}
          >
            Recargar
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onNuevo}
          >
            Nuevo
          </button>
        </div>
      </div>
      {loading ? (
        <p>Cargando usuarios...</p>
      ) : usuarios.length === 0 ? (
        <p>No hay usuarios registrados.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Documento</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr key={usuario.id}>
                <td>{usuario.id}</td>
                <td>{usuario.nombre}</td>
                <td>{usuario.documento ?? usuario.Documento ?? "-"}</td>
                <td className="actions">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onVer(usuario.id)}
                  >
                    Ver
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => onEditar(usuario.id)}
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => onEliminar(usuario.id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default UsuariosView;
