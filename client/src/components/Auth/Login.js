"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./Login.css"
import ConsumoConscienteBanner from "../../assets/banner.png"
import { login, saveToken } from "../../services/api"

function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const SECONDARY_COLOR = "#545856"

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    console.log("[v0] Tentativa de Login:", { email })

    try {
      const response = await login(email, senha)
      console.log("[v0] Login bem-sucedido:", response)

      if (response.token) {
        saveToken(response.token)
      }

      alert("Login realizado com sucesso!")
      navigate("/aparelhos")
    } catch (error) {
      console.error("[v0] Erro no login:", error)
      setError(error.message || "Erro ao fazer login. Verifique suas credenciais.")
    } finally {
      setLoading(false)
    }
  }

  const handleGoBack = () => {
    navigate(-1)
  }

  return (
    <div className="page-container">
      {/* Botão Voltar */}
      <button
        onClick={handleGoBack}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          padding: "8px 14px",
          background: "none",
          border: `1px solid ${SECONDARY_COLOR}`,
          color: SECONDARY_COLOR,
          cursor: "pointer",
          borderRadius: "6px",
          fontWeight: "bold",
          zIndex: 10,
        }}
      >
        ← Voltar
      </button>

      {/* CARD PRINCIPAL */}
      <div className="login-card">
        {/* LADO ESQUERDO */}
        <div className="login-banner">
          <img src={ConsumoConscienteBanner || "/placeholder.svg"} alt="Consumo Consciente SOLARIS" />
        </div>

        {/* LADO DIREITO */}
        <div className="login-form-container">
          <h2>Acesse sua Conta</h2>

          {error && (
            <div
              style={{
                padding: "10px",
                marginBottom: "15px",
                background: "#fee",
                border: "1px solid #fcc",
                borderRadius: "4px",
                color: "#c33",
                fontSize: "0.9em",
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-group">
            <input
              type="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
            <input
              type="password"
              placeholder="Senha"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              disabled={loading}
            />

            <div className="form-links">
              <Link to="/recuperar-senha">Esqueci a Senha?</Link>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "ENTRANDO..." : "ENTRAR"}
            </button>
          </form>

          <p className="register-link">
            Não tem conta? <Link to="/cadastro">Cadastre-se.</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
