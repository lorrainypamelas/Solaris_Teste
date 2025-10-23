const apiClient = {
  baseURL: "http://localhost:8080/api",

  async request(endpoint, options = {}) {
    const token = localStorage.getItem("token")

    const config = {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    }

    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, config)

      // Verificar se a resposta é 401 (não autorizado)
      if (response.status === 401) {
        localStorage.removeItem("token")
        window.location.href = "/login"
        throw new Error("Não autorizado")
      }

      // Se não for OK, lançar erro
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      // Tentar parsear JSON
      const data = await response.json()
      return data
    } catch (error) {
      console.error("Erro na requisição:", error)
      throw error
    }
  },

  get(endpoint) {
    return this.request(endpoint, { method: "GET" })
  },

  post(endpoint, data) {
    return this.request(endpoint, {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  put(endpoint, data) {
    return this.request(endpoint, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  delete(endpoint) {
    return this.request(endpoint, { method: "DELETE" })
  },
}

export default apiClient
