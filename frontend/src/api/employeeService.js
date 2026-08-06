// src/api/employeeService.js
// Thin wrapper around the /employees endpoints. Components call these
// functions instead of using axios directly, so request shape and
// error normalization live in one place.

import api from './axios';

export async function fetchEmployees(search = '') {
  const params = search ? { search } : {};
  const { data } = await api.get('/employees', { params });
  return data.data;
}

export async function fetchEmployee(id) {
  const { data } = await api.get(`/employees/${id}`);
  return data.data;
}

export async function createEmployee(payload) {
  const { data } = await api.post('/employees', payload);
  return data.data;
}

export async function updateEmployee(id, payload) {
  const { data } = await api.put(`/employees/${id}`, payload);
  return data.data;
}

export async function deleteEmployee(id) {
  const { data } = await api.delete(`/employees/${id}`);
  return data;
}

// Normalizes Axios errors into a plain message + field-level errors
// array so UI components don't need to know about Axios internals.
export function extractErrorMessage(error) {
  const response = error?.response?.data;
  if (response?.errors?.length) {
    return { message: response.message || 'Validation failed.', errors: response.errors };
  }
  if (response?.message) {
    return { message: response.message, errors: [] };
  }
  if (error?.code === 'ECONNABORTED') {
    return { message: 'Request timed out. Is the backend running?', errors: [] };
  }
  if (error?.message === 'Network Error') {
    return { message: 'Cannot reach the API. Is the backend running?', errors: [] };
  }
  return { message: 'Something went wrong. Please try again.', errors: [] };
}
