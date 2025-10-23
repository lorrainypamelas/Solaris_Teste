"use client"

import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import "./Cadastro.css"
import { cadastrar } from "../../services/api"

function Cadastro() {
  const navigate = useNavigate()

  const SECONDARY_COLOR = "#545856"

  const handleGoBack = () => {
    navigate(-1)
  }

  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    senha: "",
    estadoId: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    const dadosParaEnviar = {
      nome: formData.nome,
      email: formData.email,
      senha: formData.senha,
      perfil: "CLIENTE",
      estadoId: Number.parseInt(formData.estadoId, 10),
    }

    console.log("[v0] Tentativa de Cadastro:", dadosParaEnviar)

    try {
      const response = await cadastrar(dadosParaEnviar)
      console.log("[v0] Cadastro bem-sucedido:", response)

      alert("Cadastro realizado com sucesso! Faça login.")
      navigate("/login")
    } catch (error) {
      console.error("[v0] Erro no cadastro:", error)
      setError(error.message || "Erro ao realizar cadastro. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-container">
      <button
        onClick={handleGoBack}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          padding: "10px 15px",
          background: "none",
          border: `1px solid ${SECONDARY_COLOR}`,
          color: SECONDARY_COLOR,
          cursor: "pointer",
          borderRadius: "4px",
          zIndex: 9999,
          fontWeight: "bold",
        }}
      >
        &#8592; Voltar
      </button>

      <div className="login-form-container">
        <h2 style={{ color: SECONDARY_COLOR, textAlign: "center", marginBottom: "25px" }}>Crie sua Conta (RF01)</h2>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="form-group">
          <input
            type="text"
            name="nome"
            placeholder="Nome Completo"
            value={formData.nome}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={loading}
          />
          <input
            type="password"
            name="senha"
            placeholder="Senha"
            value={formData.senha}
            onChange={handleChange}
            required
            disabled={loading}
          />

          <select name="estadoId" value={formData.estadoId} onChange={handleChange} required disabled={loading}>
            <option value="">Selecione seu Estado</option>
            <option value="31">Minas Gerais</option>
            <option value="35">São Paulo</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? "CADASTRANDO..." : "CADASTRAR"}
          </button>
        </form>
        <p className="register-link">
          Já tem uma conta? <Link to="/login">Faça Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Cadastro
