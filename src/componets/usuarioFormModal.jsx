import { useState } from "react";
import Modal from "./Modal";

const EMPTY_FORM = {
  nombre: "",
  documento: "",
};

function mapUsuarioToForm(data) {
  if (!data) {
    return EMPTY_FORM;
  }

  return {
    nombre: data.nombre ?? "",
    documento: data.documento ?? data.Documento ?? "",
  };
}

function UsuarioFormModal({ mode, initialData, onSave, onClose }) {
  const [formData, setFormData] = useState(() => mapUsuarioToForm(initialData));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!formData.nombre.trim() || !formData.documento.trim()) {
      setError("Nombre y documento son obligatorios.");
      return;
    }

    try {
      setSaving(true);
      await onSave(
        { nombre: formData.nombre.trim(), documento: formData.documento.trim() },
        mode,
        initialData?.id
      );
    } catch {
      setError("No fue posible guardar la informacion.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={mode === "edit" ? "Editar Usuario" : "Nuevo Usuario"}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary" form="usuario-form" disabled={saving}>
            {saving ? "Guardando..." : "Guardar"}
          </button>
        </>
      }
    >
      <form id="usuario-form" className="form" onSubmit={handleSubmit}>
        <label htmlFor="nombre">Nombre</label>
        <input
          id="nombre"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
          placeholder="Nombre completo"
        />

        <label htmlFor="documento">Documento</label>
        <input
          id="documento"
          name="documento"
          value={formData.documento}
          onChange={handleChange}
          placeholder="Numero de documento"
        />

        {error && <p className="message error">{error}</p>}
      </form>
    </Modal>
  );
}

export default UsuarioFormModal;
