import axios from 'axios';

const API_BASE_URL = '/api/incidents';

export const incidentService = {
  async getIncidents(params = {}) {
    const response = await axios.get(API_BASE_URL, { params });
    return response.data;
  },

  async getIncidentById(id) {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  async createIncident(data) {
    const response = await axios.post(API_BASE_URL, data);
    return response.data;
  },

  async updateIncident(id, data) {
    const response = await axios.patch(`${API_BASE_URL}/${id}`, data);
    return response.data;
  }
};
