import apiClient from "./apiClient"

export const residenceService = {
  // Buscar todas as residências do usuário
  async getAll() {
    const response = await apiClient.get("/residences")
    return response.data
  },

  // Buscar residência por ID
  async getById(id) {
    const response = await apiClient.get(`/residences/${id}`)
    return response.data
  },

  // Criar nova residência
  async create(residenceData) {
    const response = await apiClient.post("/residences", residenceData)
    return response.data
  },

  // Atualizar residência
  async update(id, residenceData) {
    const response = await apiClient.put(`/residences/${id}`, residenceData)
    return response.data
  },

  // Deletar residência
  async delete(id) {
    const response = await apiClient.delete(`/residences/${id}`)
    return response.data
  },
}
