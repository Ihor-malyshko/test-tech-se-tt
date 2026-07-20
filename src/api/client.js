import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL ||
  'https://66b1f8e71ca8ad33d4f5f63e.mockapi.io';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
});
