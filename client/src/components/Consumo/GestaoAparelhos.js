"use client"

import { useState } from "react"
import "./GestaoAparelhos.css"

function GestaoAparelhos({ residenciaId, tarifaKwh }) {
  const [aparelhos, setAparelhos] = useState([])
  const [loading, setLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    nome: "",
    potencia: "",
    horasUso: "",
  })

  // Calcular consumo mensal de um aparelho
  const calcularConsumo = (potencia, horasUso) => {
    // Consumo em kWh por mês (30 dias)
    return (potencia * horasUso * 30) / 1000
  }

  // Calcular custo mensal
  const calcularCusto = (consumoKwh) => {
    return consumoKwh * tarifaKwh
  }

  // Adicionar novo aparelho
  const handleSubmit = (e) => {
    e.preventDefault()

    const novoAparelho = {
      id: Date.now(),
      nome: formData.nome,
      potencia: Number.parseFloat(formData.potencia),
      horasUso: Number.parseFloat(formData.horasUso),
    }

    const consumoMensal = calcularConsumo(novoAparelho.potencia, novoAparelho.horasUso)
    const custoMensal = calcularCusto(consumoMensal)

    setAparelhos([
      ...aparelhos,
      {
        ...novoAparelho,
        consumoMensal,
        custoMensal,
      },
    ])

    // Limpar formulário
    setFormData({ nome: "", potencia: "", horasUso: "" })
    setShowForm(false)
  }

  // Remover aparelho
  const handleRemover = (id) => {
    setAparelhos(aparelhos.filter((ap) => ap.id !== id))
  }

  // Calcular totais
  const totalConsumo = aparelhos.reduce((acc, ap) => acc + ap.consumoMensal, 0)
  const totalCusto = aparelhos.reduce((acc, ap) => acc + ap.custoMensal, 0)

  return (
    <div className="gestao-aparelhos-container">
      <div className="gestao-header">
        <h1>Gestão de Aparelhos</h1>
        <p>
          Residência ID: {residenciaId} | Tarifa: R$ {tarifaKwh.toFixed(2)}/kWh
        </p>
      </div>

      <div className="gestao-actions">
        <button onClick={() => setShowForm(!showForm)} className="btn-adicionar">
          {showForm ? "Cancelar" : "+ Adicionar Aparelho"}
        </button>
      </div>

      {showForm && (
        <div className="form-aparelho">
          <h3>Novo Aparelho</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Nome do Aparelho</label>
              <input
                type="text"
                value={formData.nome}
                onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                placeholder="Ex: Geladeira, TV, Ar Condicionado"
                required
              />
            </div>

            <div className="form-group">
              <label>Potência (Watts)</label>
              <input
                type="number"
                value={formData.potencia}
                onChange={(e) => setFormData({ ...formData, potencia: e.target.value })}
                placeholder="Ex: 150"
                required
                min="1"
              />
            </div>

            <div className="form-group">
              <label>Horas de Uso por Dia</label>
              <input
                type="number"
                step="0.5"
                value={formData.horasUso}
                onChange={(e) => setFormData({ ...formData, horasUso: e.target.value })}
                placeholder="Ex: 8"
                required
                min="0.5"
                max="24"
              />
            </div>

            <button type="submit" className="btn-salvar">
              Salvar Aparelho
            </button>
          </form>
        </div>
      )}

      <div className="lista-aparelhos">
        <h2>Meus Aparelhos ({aparelhos.length})</h2>

        {aparelhos.length === 0 ? (
          <div className="empty-state">
            <p>Nenhum aparelho cadastrado ainda.</p>
            <p>Adicione seus aparelhos para calcular o consumo de energia!</p>
          </div>
        ) : (
          <div className="aparelhos-grid">
            {aparelhos.map((aparelho) => (
              <div key={aparelho.id} className="aparelho-card">
                <div className="aparelho-header">
                  <h3>{aparelho.nome}</h3>
                  <button onClick={() => handleRemover(aparelho.id)} className="btn-remover">
                    ✕
                  </button>
                </div>
                <div className="aparelho-info">
                  <p>
                    <strong>Potência:</strong> {aparelho.potencia}W
                  </p>
                  <p>
                    <strong>Uso diário:</strong> {aparelho.horasUso}h
                  </p>
                  <p>
                    <strong>Consumo mensal:</strong> {aparelho.consumoMensal.toFixed(2)} kWh
                  </p>
                  <p className="custo">
                    <strong>Custo mensal:</strong> R$ {aparelho.custoMensal.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {aparelhos.length > 0 && (
        <div className="resumo-total">
          <h2>Resumo Mensal</h2>
          <div className="resumo-grid">
            <div className="resumo-item">
              <span className="resumo-label">Consumo Total:</span>
              <span className="resumo-valor">{totalConsumo.toFixed(2)} kWh</span>
            </div>
            <div className="resumo-item">
              <span className="resumo-label">Custo Total:</span>
              <span className="resumo-valor custo-destaque">R$ {totalCusto.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GestaoAparelhos
