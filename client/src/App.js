import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useLocation
} from "react-router-dom"

// Importar os componentes existentes
import Login from "./components/Auth/Login"
import Cadastro from "./components/Auth/Cadastro"
import GestaoAparelhos from "./components/Consumo/GestaoAparelhos"
import Home from "./components/Home/Home"
import Perfil from "./components/Perfil/Perfil"

// Importar os novos componentes
import Newsletter from "./components/Newsletter/Newsletter"
import Dicas from "./components/Dicas/Dicas"

import "./App.css"

function AppContent() {
  const location = useLocation()

  // Define rotas onde o cabeçalho NÃO aparece
  const hideHeaderOn = ["/login", "/cadastro", "/recuperar-senha"]
  const shouldHideHeader = hideHeaderOn.includes(location.pathname)

  // Simulação de dados para Gestão de Aparelhos
  const idDaResidenciaAtiva = 1
  const tarifaAtual = 0.85

  return (
    <>
      {/* ========== HEADER / NAVBAR ========== */}
      {!shouldHideHeader && (
        <header
          style={{
            padding: "15px",
            background: "#282c34",
            color: "white",
            display: "flex",
            justifyContent: "flex-start",
            gap: "20px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
          }}
        >
          <Link
            to="/"
            style={{
              color: "white",
              textDecoration: "none",
              fontWeight: "bold"
            }}
          >
            SOLARIS
          </Link>
          <Link to="/home" style={{ color: "white", textDecoration: "none" }}>
            Início
          </Link>
          <Link to="/perfil" style={{ color: "white", textDecoration: "none" }}>
            Perfil
          </Link>
          <Link to="/login" style={{ color: "white", textDecoration: "none" }}>
            Login
          </Link>
          <Link
            to="/aparelhos"
            style={{ color: "white", textDecoration: "none" }}
          >
            Meus Aparelhos
          </Link>
          {/*<Link
            to="/newsletter"
            style={{ color: "white", textDecoration: "none" }}
          >
            Newsletter
          </Link>
          <Link to="/dicas" style={{ color: "white", textDecoration: "none" }}>
            Dicas
          </Link>*/}
        </header>
      )}

      {/* ========== CONTEÚDO PRINCIPAL ========== */}
      <main style={{ padding: shouldHideHeader ? "0" : "20px" }}>
        <Routes>
          {/* Páginas principais */}
          <Route path="/cadastro" element={<Cadastro />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/perfil" element={<Perfil />} />

          {/* Aparelhos */}
          <Route
            path="/aparelhos"
            element={
              <GestaoAparelhos
                residenciaId={idDaResidenciaAtiva}
                tarifaKwh={tarifaAtual}
              />
            }
          />

          {/* Novas rotas*/}
          <Route path="/newsletter" element={<Newsletter />} />
          <Route path="/dicas" element={<Dicas />} />

          {/* Página inicial */}
          <Route
            path="/"
            element={
              <>
                <h1>Bem-vindo ao SOLARIS - Uso Consciente de Energia!</h1>
                <p>
                  Comece criando sua conta ou fazendo login para calcular seu
                  consumo.
                </p>
              </>
            }
          />

          {/* Recuperar senha */}
          <Route
            path="/recuperar-senha"
            element={<h2>Recuperação de Senha (RF03 - a implementar)</h2>}
          />
        </Routes>
      </main>
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
