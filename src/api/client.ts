import axios from 'axios';

// In development (VITE_API_URL empty) the Vite proxy forwards /api/* → localhost:8000.
// In production set VITE_API_URL to the backend origin (no trailing slash).
const baseURL = import.meta.env.VITE_API_URL || '/api';

const client = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 120_000,
});

client.interceptors.response.use(
  (res) => res,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error('No se puede conectar al servidor. Verifica que el backend esté corriendo en el puerto 8000.'),
      );
    }
    const message =
      error.response?.data?.detail ||
      error.response?.data?.error ||
      error.response?.data?.message ||
      error.message ||
      'Error desconocido';
    return Promise.reject(new Error(message));
  },
);

export default client;
