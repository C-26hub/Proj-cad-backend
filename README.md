# 📦 Backend - Sistema de Cadastro de Projetos

Este é o backend de uma aplicação de cadastramento de projetos, desenvolvido utilizando **Node.js**. A API é responsável por cadastrar projetos e suas respectivas informações, oferecendo endpoints para criação, leitura, atualização e exclusão de dados.

---

## 🚀 Tecnologias Utilizadas

* Node.js
* Express
* Banco de Dados - MongoDB
* ORM/ODM - Mongoose
* Dotenv para variáveis de ambiente

---

## 📁 Estrutura do Projeto

```
backend/
├── controllers/     # Lógica das requisições
├── models/          # Modelos do banco de dados
├── routes/          # Definição das rotas
├── .gitgnore        
├── package-lock.json
├── package.json          
└── server.js        # Configuração principal da aplicação
```

---

## ⚙️ Instalação e Execução

### Pré-requisitos

* Node.js instalado
* Gerenciador de pacotes (npm ou yarn)
* Banco de dados configurado

### Passos

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Acesse a pasta
cd proj-cad-backend

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env

# Execute o projeto
npm run dev
```


---

## 📌 Endpoints Principais

### 📂 Projetos

| Método | Rota          | Descrição             |
| ------ | ------------- | --------------------- |
| POST   | /projects     | Criar projeto         |
| GET    | /projects     | Listar projetos       |
| GET    | /projects/:id | Buscar projeto por ID |
| PUT    | /projects/:id | Atualizar projeto     |
| DELETE | /projects/:id | Deletar projeto       |

---

## 📄 Exemplo de Requisição

### Criar Projeto

```json
POST /projects

{
  "name": "Sistema de Compostagem Inteligente",
  "description": "Projeto com sensor para monitoramento de composteiras",
  "status": "em andamento"
}
```

---

## 🧪 Testes

Para rodar os testes:

```bash
npm run test
```

---

## 👨‍💻 Autoria

- Maria Cecília | cecilmari33@gmail.com
- projeto para fins acadêmicos

