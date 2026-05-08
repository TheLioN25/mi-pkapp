const API_URL = "http://localhost:8080/api/usuarios";

async function parseResponse(response) {
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Error en la comunicacion con el backend.");
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function listarUsuarios() {
  const response = await fetch(API_URL);
  return parseResponse(response);
}

export async function obtenerUsuario(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return parseResponse(response);
}

export async function crearUsuario(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return parseResponse(response);
}

export async function actualizarUsuario(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return parseResponse(response);
}

export async function eliminarUsuario(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}
