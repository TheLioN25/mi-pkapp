import Modal from "./Modal";

function ConfirmDeleteModal({ usuario, onConfirm, onClose }) {
  return (
    <Modal
      title="Eliminar Usuario"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Eliminar
          </button>
        </>
      }
    >
      <p>
        Esta accion eliminara el usuario <strong>{usuario.nombre}</strong> de forma
        permanente.
      </p>
    </Modal>
  );
}

export default ConfirmDeleteModal;
