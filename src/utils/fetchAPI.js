import { API_BASE_URL } from '../config/constants.js';

export async function fetchAPI(endpoint, options = {}) {
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error en la petición:', error.message);
        throw error; // Re-lanzamos el error para manejarlo en las capas superiores
    }
}