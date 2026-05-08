import Modal from "./Modal";

function UsuarioDetailModal({ usuario, onClose }) {
  return (
    <Modal
      title="Detalle del Usuario"
      onClose={onClose}
      footer={
        <button type="button" className="btn btn-primary" onClick={onClose}>
          Cerrar
        </button>
      }
    >
      <div className="detail-grid">
        <div>
          <span>ID</span>
          <strong>{usuario.id ?? "-"}</strong>
        </div>
        <div>
          <span>Nombre</span>
          <strong>{usuario.nombre ?? "-"}</strong>
        </div>
        <div>
          <span>Documento</span>
          <strong>{usuario.documento ?? usuario.Documento ?? "-"}</strong>
        </div>
      </div>
    </Modal>
  );
}

export default UsuarioDetailModal;
