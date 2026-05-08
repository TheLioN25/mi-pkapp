import { useCallback, useEffect, useState } from "react";
import "./App.css";
import ConfirmDeleteModal from "./componets/ConfirmDeleteModal";
import UsuarioDetailModal from "./componets/usuarioDetailModal";
import UsuarioFormModal from "./componets/usuarioFormModal";
import InicioView from "./views/InicioView";
import UsuariosView from "./views/UsuariosView";
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
  obtenerUsuario,
} from "./service/usuarioApi";

function App() {
  const [activeView, setActiveView] = useState("inicio");
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [usuarioDetalle, setUsuarioDetalle] = useState(null);
  const [usuarioEliminar, setUsuarioEliminar] = useState(null);
  const [formModal, setFormModal] = useState({
    open: false,
    mode: "create",
    data: null,
  });

  const cargarUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await listarUsuarios();
      setUsuarios(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "No fue posible cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      try {
        const data = await listarUsuarios();
        if (mounted) {
          setUsuarios(Array.isArray(data) ? data : []);
          setError("");
        }
      } catch (err) {
        if (mounted) {
          setError(err.message || "No fue posible cargar los usuarios.");
        }
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, []);

  const limpiarMensajes = () => {
    setMessage("");
    setError("");
  };

  const abrirModalCrear = () => {
    limpiarMensajes();
    setFormModal({ open: true, mode: "create", data: null });
  };

  const abrirModalEditar = async (id) => {
    try {
      limpiarMensajes();
      const usuario = await obtenerUsuario(id);
      setFormModal({ open: true, mode: "edit", data: usuario });
    } catch (err) {
      setError(err.message || "No fue posible cargar el usuario.");
    }
  };

  const abrirModalDetalle = async (id) => {
    try {
      limpiarMensajes();
      const usuario = await obtenerUsuario(id);
      setUsuarioDetalle(usuario);
    } catch (err) {
      setError(err.message || "No fue posible obtener el detalle.");
    }
  };

  const abrirModalEliminar = (id) => {
    const encontrado = usuarios.find((u) => u.id === id);
    if (encontrado) {
      setUsuarioEliminar(encontrado);
    }
  };

  const guardarUsuario = async (data, mode, id) => {
    try {
      limpiarMensajes();
      if (mode === "edit" && id != null) {
        await actualizarUsuario(id, data);
        setMessage("Usuario actualizado correctamente.");
      } else {
        await crearUsuario(data);
        setMessage("Usuario creado correctamente.");
      }
      setFormModal({ open: false, mode: "create", data: null });
      await cargarUsuarios();
    } catch (err) {
      setError(err.message || "No fue posible guardar el usuario.");
    }
  };

  const confirmarEliminar = async () => {
    if (!usuarioEliminar) {
      return;
    }

    try {
      limpiarMensajes();
      await eliminarUsuario(usuarioEliminar.id);
      setMessage("Usuario eliminado correctamente.");
      setUsuarioEliminar(null);
      await cargarUsuarios();
    } catch (err) {
      setError(err.message || "No fue posible eliminar el usuario.");
    }
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <h1>Listado de Usuarios</h1>
          <p>Informacion conectada entre plataformas</p>
        </div>

        <nav className="menu">
          <button
            type="button"
            className={`btn ${activeView === "inicio" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setActiveView("inicio")}
          >
            Inicio
          </button>
          <button
            type="button"
            className={`btn ${activeView === "usuarios" ? "btn-primary" : "btn-ghost"}`}
            onClick={() => setActiveView("usuarios")}
          >
            Gestion
          </button>
        </nav>
      </header>

      <main className="content">
        {message && <p className="message success">{message}</p>}
        {error && <p className="message error">{error}</p>}

        {activeView === "inicio" ? (
          <InicioView
            totalUsuarios={usuarios.length}
            onIrGestion={() => setActiveView("usuarios")}
            onNuevo={abrirModalCrear}
          />
        ) : (
          <UsuariosView
            usuarios={usuarios}
            loading={loading}
            onReload={cargarUsuarios}
            onNuevo={abrirModalCrear}
            onVer={abrirModalDetalle}
            onEditar={abrirModalEditar}
            onEliminar={abrirModalEliminar}
          />
        )}
      </main>

      {formModal.open && (
        <UsuarioFormModal
          mode={formModal.mode}
          initialData={formModal.data}
          onSave={guardarUsuario}
          onClose={() => setFormModal({ open: false, mode: "create", data: null })}
        />
      )}

      {usuarioDetalle && (
        <UsuarioDetailModal
          usuario={usuarioDetalle}
          onClose={() => setUsuarioDetalle(null)}
        />
      )}

      {usuarioEliminar && (
        <ConfirmDeleteModal
          usuario={usuarioEliminar}
          onConfirm={confirmarEliminar}
          onClose={() => setUsuarioEliminar(null)}
        />
      )}
    </div>
  );
}

export default App;
