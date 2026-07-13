# 📧 Email Queue API

Construí esta API simples com o objetivo principal de entender na prática o funcionamento do **Redis** e explorar os componentes de mensageria que se atrelam a ele. O projeto lida com filas e processamento assíncrono (background jobs), consolidando a construção de arquiteturas limpas no ecossistema **Node.js** e **Express.js**.

## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias:

*   **Node.js & Express.js:** Base da aplicação e roteamento da API.
*   **TypeScript:** Tipagem estática para maior segurança e previsibilidade do código.
*   **BullMQ & Redis:** Gerenciamento da fila de tarefas e processamento assíncrono.
*   **Nodemailer:** Integração para o disparo de e-mails reais.
*   **Zod:** Validação rigorosa dos dados de entrada.
*   **Bull-Board:** Dashboard visual para monitoramento da fila em tempo real.

## ✨ Funcionalidades

*   **Processamento Assíncrono:** Os e-mails são enviados para uma fila no Redis, liberando a API imediatamente para novas requisições.
*   **Resiliência (Backoff):** Em caso de falha no servidor de e-mail, o sistema realiza até 3 novas tentativas automáticas com esperas exponenciais (5s, 10s, etc).
*   **Validação de Dados:** Proteção nas rotas garantindo que apenas requisições com dados válidos entrem na fila.
*   **Monitoramento Visual:** Interface gráfica integrada para acompanhar o status de cada job (Ativo, Concluído, Falhou).

## 🛠️ Como rodar o projeto localmente

### Pré-requisitos
*   [Node.js](https://nodejs.org/) instalado.
*   [Redis](https://redis.io/) rodando localmente ou em um container Docker (`redis-server`).
*   Conta no [Mailtrap](https://mailtrap.io/) (para simular o envio de e-mails).

### Passos para instalação

1. Clone o repositório:
\`\`\`bash
git clone https://github.com/seu-usuario/nome-do-repositorio.git
\`\`\`

2. Entre na pasta do projeto e instale as dependências:
\`\`\`bash
cd nome-do-repositorio
npm install
\`\`\`

3. Crie um arquivo `.env` na raiz do projeto e configure suas variáveis de ambiente:
\`\`\`env
PORT=3000
REDIS_URL=redis://127.0.0.1:6379

# Credenciais do Mailtrap
MAIL_HOST=sandbox.smtp.mailtrap.io
MAIL_PORT=2525
MAIL_USER=seu_usuario_aqui
MAIL_PASS=sua_senha_aqui
\`\`\`

4. Inicie o servidor em modo de desenvolvimento:
\`\`\`bash
npm run dev
\`\`\`

### 📡 Rotas da API

*   **`POST /jobs/email`**: Envia um novo e-mail para a fila.
    *   **Body (JSON):** 
        \`\`\`json
        { 
          "to": "email@exemplo.com", 
          "subject": "Assunto do e-mail", 
          "body": "Corpo da mensagem" 
        }
        \`\`\`
*   **`GET /jobs/:id`**: Consulta o status atual de um job específico através do seu ID.
*   **`GET /admin/queues`**: Acessa o dashboard visual de monitoramento do Bull-Board direto no navegador.