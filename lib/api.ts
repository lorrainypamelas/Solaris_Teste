const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api/v1"

export interface LoginData {
  email: string
  senha: string
}

export interface CadastroData {
  nome: string
  email: string
  senha: string
  perfil?: string
  estadoId?: number
}

export interface Usuario {
  id: number
  nome: string
  email: string
  perfil: string
  estadoId?: number
  criadoEm: string
  atualizadoEm?: string
}

export async function login(data: LoginData): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (response.ok) {
      return await response.json()
    }

    return false
  } catch (error) {
    console.error("[v0] Erro ao fazer login:", error)
    return false
  }
}

export async function cadastrar(data: CadastroData): Promise<Usuario | null> {
  try {
    const response = await fetch(`${API_BASE_URL}/usuarios`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...data,
        perfil: data.perfil || "USUARIO",
      }),
    })

    if (response.ok) {
      return await response.json()
    }

    const errorText = await response.text()
    console.error("[v0] Erro ao cadastrar:", errorText)
    return null
  } catch (error) {
    console.error("[v0] Erro ao cadastrar:", error)
    return null
  }
}
