# SOLARIS - Cliente React

Frontend do sistema SOLARIS conectado ao backend Spring Boot.

## Configuração

1. Instale as dependências:
\`\`\`bash
npm install
\`\`\`

2. Configure a URL do backend no arquivo `.env.local`:
\`\`\`
REACT_APP_API_URL=http://localhost:8080/api/v1
\`\`\`

3. Certifique-se de que o backend Spring Boot está rodando em `http://localhost:8080`

4. Inicie o servidor de desenvolvimento:
\`\`\`bash
npm start
\`\`\`

## Funcionalidades Implementadas

- **Login (RF02)**: Autenticação de usuários via `/api/v1/usuarios/login`
- **Cadastro (RF01)**: Registro de novos usuários via `/api/v1/usuarios`
- Estados de loading durante requisições
- Tratamento de erros com mensagens amigáveis
- Navegação entre páginas com React Router

## Estrutura

\`\`\`
client/
├── src/
│   ├── components/
│   │   └── Auth/
│   │       ├── Login.js
│   │       ├── Login.css
│   │       ├── Cadastro.js
│   │       └── Cadastro.css
│   ├── services/
│   │   └── api.js          # Serviço de comunicação com backend
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── .env.local              # Variáveis de ambiente
