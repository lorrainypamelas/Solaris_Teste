"use client"

import { useNavigate } from "react-router-dom"

const MailIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

const SmartphoneIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <path d="M12 18h.01" />
  </svg>
)

const UserIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const LightbulbIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
  </svg>
)

const Home = () => {
  const navigate = useNavigate()

  const cards = [
    {
      title: "Newsletter",
      description: "Receba novidades e atualizações",
      icon: MailIcon,
      path: "/newsletter",
      color: "#fcd53f",
    },
    {
      title: "Meus Aparelhos",
      description: "Gerencie seus dispositivos",
      icon: SmartphoneIcon,
      path: "/aparelhos",
      color: "#fcd53f",
    },
    {
      title: "Perfil",
      description: "Edite suas informações",
      icon: UserIcon,
      path: "/perfil",
      color: "#fcd53f",
    },
    {
      title: "Dicas",
      description: "Aprenda a economizar energia",
      icon: LightbulbIcon,
      path: "/dicas",
      color: "#fcd53f",
    },
  ]

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#ffffff", padding: "24px" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: "48px", textAlign: "center" }}>
          <h1 style={{ fontSize: "36px", fontWeight: "bold", color: "#545856", marginBottom: "8px" }}>
            Seja bem-vindo!
          </h1>
          <p style={{ color: "#545856", opacity: 0.7 }}>Escolha uma opção para começar</p>
        </div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
          }}
        >
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <button
                key={card.path}
                onClick={() => navigate(card.path)}
                style={{
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: "16px",
                  padding: "24px",
                  backgroundColor: `${card.color}20`,
                  border: `2px solid ${card.color}40`,
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)"
                  e.currentTarget.style.borderColor = card.color
                  e.currentTarget.style.boxShadow = `0 10px 25px ${card.color}30`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)"
                  e.currentTarget.style.borderColor = `${card.color}40`
                  e.currentTarget.style.boxShadow = "none"
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    marginBottom: "16px",
                    display: "inline-flex",
                    padding: "12px",
                    borderRadius: "12px",
                    backgroundColor: `${card.color}20`,
                    color: card.color,
                  }}
                >
                  <Icon />
                </div>

                {/* Content */}
                <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#545856", marginBottom: "8px" }}>
                  {card.title}
                </h3>
                <p style={{ fontSize: "14px", color: "#545856", opacity: 0.7 }}>{card.description}</p>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Home
