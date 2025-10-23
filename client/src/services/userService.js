import apiClient from "./apiClient"

export const userService = {
  // Buscar perfil do usuário
  async getProfile() {
    const response = await apiClient.get("/users/profile")
    return response.data
  },

  // Atualizar perfil do usuário
  async updateProfile(profileData) {
    const response = await apiClient.put("/users/profile", profileData)
    return response.data
  },
}
