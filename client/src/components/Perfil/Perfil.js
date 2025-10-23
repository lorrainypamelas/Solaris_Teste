"use client"

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { userService } from "../../services/userService"
import { residenceService } from "../../services/residenceService"

const ArrowLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const SaveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
    <polyline points="17 21 17 13 7 13 7 21" />
    <polyline points="7 3 7 8 15 8" />
  </svg>
)

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
)

const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
)

const HomeIconSvg = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
)

const Perfil = () => {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [profile, setProfile] = useState({
    nome: "",
    telefone: "",
    estado: "",
  })
  const [residencias, setResidencias] = useState([])
  const [novaResidencia, setNovaResidencia] = useState({
    nome: "",
    endereco: "",
    cidade: "",
    estado: "",
  })

  // Carregar dados do perfil
  useEffect(() => {
    loadProfile()
    loadResidencias()
  }, [])

  const loadProfile = async () => {
    try {
      setLoading(true)
      const data = await userService.getProfile()
      setProfile(data)
    } catch (error) {
      console.error("Erro ao carregar perfil:", error)
      alert("Erro ao carregar perfil")
    } finally {
      setLoading(false)
    }
  }

  const loadResidencias = async () => {
    try {
      const data = await residenceService.getAll()
      setResidencias(data)
    } catch (error) {
      console.error("Erro ao carregar residências:", error)
    }
  }

  const handleSaveProfile = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      await userService.updateProfile(profile)
      alert("Perfil atualizado com sucesso!")
    } catch (error) {
      console.error("Erro ao salvar perfil:", error)
      alert("Erro ao salvar perfil")
    } finally {
      setLoading(false)
    }
  }

  const handleAddResidencia = async (e) => {
    e.preventDefault()
    if (!novaResidencia.nome || !novaResidencia.endereco) {
      alert("Preencha todos os campos obrigatórios")
      return
    }

    try {
      const created = await residenceService.create(novaResidencia)
      setResidencias([...residencias, created])
      setNovaResidencia({ nome: "", endereco: "", cidade: "", estado: "" })
      alert("Residência adicionada com sucesso!")
    } catch (error) {
      console.error("Erro ao adicionar residência:", error)
      alert("Erro ao adicionar residência")
    }
  }

  const handleRemoveResidencia = async (id) => {
    if (!window.confirm("Deseja realmente remover esta residência?")) {
      return
    }

    try {
      await residenceService.delete(id)
      setResidencias(residencias.filter((r) => r.id !== id))
      alert("Residência removida com sucesso!")
    } catch (error) {
      console.error("Erro ao remover residência:", error)
      alert("Erro ao remover residência")
    }
  }

  const estados = [
    "AC",
    "AL",
    "AP",
    "AM",
    "BA",
    "CE",
    "DF",
    "ES",
    "GO",
    "MA",
    "MT",
    "MS",
    "MG",
    "PA",
    "PB",
    "PR",
    "PE",
    "PI",
    "RJ",
    "RN",
    "RS",
    "RO",
    "RR",
    "SC",
    "SP",
    "SE",
    "TO",
  ]

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#ffffff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ color: "#545856" }}>Carregando...</div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", padding: "24px" }}>
      <div style={{ maxWidth: "896px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "16px" }}>
          <button
            onClick={() => navigate("/")}
            style={{
              padding: "8px",
              backgroundColor: "transparent",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fcd53f20")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          >
            <ArrowLeftIcon />
          </button>
          <h1 style={{ fontSize: "30px", fontWeight: "bold", color: "#545856" }}>Meu Perfil</h1>
        </div>

        {/* Formulário de Perfil */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            border: "1px solid #e5e5e5",
            padding: "24px",
            marginBottom: "24px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#545856", marginBottom: "16px" }}>
            Informações Pessoais
          </h2>
          <form onSubmit={handleSaveProfile} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label
                style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#545856", marginBottom: "4px" }}
              >
                Nome Completo
              </label>
              <input
                type="text"
                value={profile.nome}
                onChange={(e) => setProfile({ ...profile, nome: e.target.value })}
                style={{
                  width: "100%",
                  padding: "8px 16px",
                  border: "1px solid #d4d4d4",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
                required
              />
            </div>

            <div>
              <label
                style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#545856", marginBottom: "4px" }}
              >
                Telefone
              </label>
              <input
                type="tel"
                value={profile.telefone}
                onChange={(e) => setProfile({ ...profile, telefone: e.target.value })}
                style={{
                  width: "100%",
                  padding: "8px 16px",
                  border: "1px solid #d4d4d4",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
                placeholder="(00) 00000-0000"
                required
              />
            </div>

            <div>
              <label
                style={{ display: "block", fontSize: "14px", fontWeight: "500", color: "#545856", marginBottom: "4px" }}
              >
                Estado
              </label>
              <select
                value={profile.estado}
                onChange={(e) => setProfile({ ...profile, estado: e.target.value })}
                style={{
                  width: "100%",
                  padding: "8px 16px",
                  border: "1px solid #d4d4d4",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
                required
              >
                <option value="">Selecione um estado</option>
                {estados.map((estado) => (
                  <option key={estado} value={estado}>
                    {estado}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "#fcd53f",
                color: "#545856",
                fontWeight: "500",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e5c038")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fcd53f")}
            >
              <SaveIcon />
              Salvar Alterações
            </button>
          </form>
        </div>

        {/* Gestão de Residências */}
        <div
          style={{
            backgroundColor: "white",
            borderRadius: "16px",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            border: "1px solid #e5e5e5",
            padding: "24px",
          }}
        >
          <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#545856", marginBottom: "16px" }}>
            Minhas Residências
          </h2>

          {/* Lista de Residências */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
            {residencias.length === 0 ? (
              <p style={{ color: "#545856", opacity: 0.6, textAlign: "center", padding: "16px 0" }}>
                Nenhuma residência cadastrada
              </p>
            ) : (
              residencias.map((residencia) => (
                <div
                  key={residencia.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px",
                    backgroundColor: "#f9f9f9",
                    borderRadius: "8px",
                    border: "1px solid #e5e5e5",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{ padding: "8px", backgroundColor: "#fcd53f20", borderRadius: "8px", color: "#fcd53f" }}
                    >
                      <HomeIconSvg />
                    </div>
                    <div>
                      <h3 style={{ fontWeight: "500", color: "#545856" }}>{residencia.nome}</h3>
                      <p style={{ fontSize: "14px", color: "#545856", opacity: 0.6 }}>
                        {residencia.endereco} - {residencia.cidade}/{residencia.estado}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveResidencia(residencia.id)}
                    style={{
                      padding: "8px",
                      color: "#ef4444",
                      backgroundColor: "transparent",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                      transition: "background-color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#fef2f2")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <TrashIcon />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Formulário Nova Residência */}
          <form
            onSubmit={handleAddResidencia}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              paddingTop: "16px",
              borderTop: "1px solid #e5e5e5",
            }}
          >
            <h3 style={{ fontWeight: "500", color: "#545856" }}>Adicionar Nova Residência</h3>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "16px" }}>
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#545856",
                    marginBottom: "4px",
                  }}
                >
                  Nome/Apelido
                </label>
                <input
                  type="text"
                  value={novaResidencia.nome}
                  onChange={(e) => setNovaResidencia({ ...novaResidencia, nome: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "8px 16px",
                    border: "1px solid #d4d4d4",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                  placeholder="Ex: Casa Principal"
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#545856",
                    marginBottom: "4px",
                  }}
                >
                  Endereço
                </label>
                <input
                  type="text"
                  value={novaResidencia.endereco}
                  onChange={(e) => setNovaResidencia({ ...novaResidencia, endereco: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "8px 16px",
                    border: "1px solid #d4d4d4",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                  placeholder="Rua, número"
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#545856",
                    marginBottom: "4px",
                  }}
                >
                  Cidade
                </label>
                <input
                  type="text"
                  value={novaResidencia.cidade}
                  onChange={(e) => setNovaResidencia({ ...novaResidencia, cidade: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "8px 16px",
                    border: "1px solid #d4d4d4",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                  placeholder="Cidade"
                  required
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: "14px",
                    fontWeight: "500",
                    color: "#545856",
                    marginBottom: "4px",
                  }}
                >
                  Estado
                </label>
                <select
                  value={novaResidencia.estado}
                  onChange={(e) => setNovaResidencia({ ...novaResidencia, estado: e.target.value })}
                  style={{
                    width: "100%",
                    padding: "8px 16px",
                    border: "1px solid #d4d4d4",
                    borderRadius: "8px",
                    fontSize: "14px",
                  }}
                  required
                >
                  <option value="">Selecione</option>
                  {estados.map((estado) => (
                    <option key={estado} value={estado}>
                      {estado}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "#fcd53f",
                color: "#545856",
                fontWeight: "500",
                padding: "8px 16px",
                borderRadius: "8px",
                border: "none",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "background-color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e5c038")}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#fcd53f")}
            >
              <PlusIcon />
              Adicionar Residência
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Perfil
