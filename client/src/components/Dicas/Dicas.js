import { Link } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

export default function Dicas() {
  return (
    <div style={{ minHeight: "100vh", background: "#f5f5f5", display: "flex", justifyContent: "center", alignItems: "center", padding: "16px" }}>
      <div style={{ maxWidth: "600px", width: "100%", background: "#fff", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <Link to="/">
          <button style={{ border: "none", background: "transparent", color: "#555", display: "flex", alignItems: "center", cursor: "pointer", marginBottom: "16px" }}>
            <ArrowLeft size={16} style={{ marginRight: "8px" }} /> Voltar
          </button>
        </Link>

        <div>
          <h3 style={{ marginBottom: "4px" }}>Dicas de Economia</h3>
          <p style={{ color: "#777", fontSize: "14px", marginBottom: "16px" }}>
            Aprenda a reduzir seu consumo de energia
          </p>
          <p style={{ color: "#555" }}>
            Esta funcionalidade estará disponível em breve.
          </p>
        </div>
      </div>
    </div>
  )
}
