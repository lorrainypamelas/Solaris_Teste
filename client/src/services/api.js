// Serviço de API para comunicação com o backend Spring Boot
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:8080/api/v1"

// Função auxiliar para fazer requisições
async function fetchAPI(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`

  const config = {
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
    ...options,
  }

  try {
    const response = await fetch(url, config)
    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || "Erro na requisição")
    }

    return data
  } catch (error) {
    console.error("[v0] Erro na API:", error)
    throw error
  }
}

// Função de Login (RF02)
export async function login(email, senha) {
  return fetchAPI("/usuarios/login", {
    method: "POST",
    body: JSON.stringify({ email, senha }),
  })
}

// Função de Cadastro (RF01)
export async function cadastrar(usuarioData) {
  // Backend espera: nome, email, senha, perfil, estadoId
  const payload = {
    nome: usuarioData.nome,
    email: usuarioData.email,
    senha: usuarioData.senha,
    perfil: usuarioData.perfil || "USUARIO", // Perfil padrão
    estadoId: Number.parseInt(usuarioData.estadoId), // Converte para número
  }

  return fetchAPI("/usuarios", {
    method: "POST",
    body: JSON.stringify(payload),
  })
}

// Função para salvar token no localStorage
export function saveToken(token) {
  localStorage.setItem("authToken", token)
}

// Função para obter token do localStorage
export function getToken() {
  return localStorage.getItem("authToken")
}

// Função para remover token (logout)
export function removeToken() {
  localStorage.removeItem("authToken")
}

// Função para verificar se está autenticado
export function isAuthenticated() {
  return !!getToken()
}
