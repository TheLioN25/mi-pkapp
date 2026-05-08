function InicioView({ totalUsuarios, onIrGestion, onNuevo }) {
  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2>Panel de Inicio</h2>
          <p>Resumen rapido del modulo de usuarios.</p>
        </div>
      </div>

      <div className="stats">
        <p>
          Total de usuarios registrados: <strong>{totalUsuarios}</strong>
        </p>
      </div>

      <div className="toolbar">
        <button type="button" className="btn btn-primary" onClick={onIrGestion}>
          Ir a Gestion
        </button>
        <button type="button" className="btn btn-secondary" onClick={onNuevo}>
          Crear Usuario
        </button>
      </div>
    </section>
  );
}

export default InicioView;
