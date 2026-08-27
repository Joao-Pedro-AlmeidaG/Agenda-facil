# 📅 AgendaFácil

Sistema WEB para gerenciamento de serviços e agendamentos.

O projeto foi desenvolvido como parte da competência de desenvolvimento de aplicações WEB, utilizando integração entre **Frontend, Backend, Banco de Dados e Serviços WEB**.

---

## 🎯 Objetivo

O AgendaFácil tem como objetivo facilitar o gerenciamento de serviços e agendamentos, centralizando as informações em uma aplicação WEB.

A proposta é reduzir problemas comuns no controle manual de horários, serviços e clientes, proporcionando maior organização e facilidade de acesso às informações.

---

## ❗ Problema

Muitos estabelecimentos realizam o controle de seus agendamentos utilizando agendas físicas, mensagens, planilhas ou outros métodos manuais.

Esse tipo de controle pode causar:

- Conflitos de horários;
- Perda de informações;
- Dificuldade para consultar agendamentos;
- Falta de organização;
- Dificuldade no gerenciamento dos serviços;
- Dificuldade para acompanhar o histórico de atendimentos.

O AgendaFácil busca solucionar esses problemas através de uma aplicação centralizada para gerenciamento de usuários, serviços e agendamentos.

---

## 👥 Público-alvo

A aplicação será destinada principalmente a:

- Administradores;
- Funcionários;
- Clientes.

---

## 🚀 Funcionalidades

### Usuários

- Cadastro de usuários;
- Consulta de usuários;
- Atualização de usuários;
- Exclusão de usuários;
- Controle de tipos de usuário.

### Autenticação

- Login;
- Autenticação utilizando JWT;
- Criptografia de senhas utilizando bcrypt;
- Controle de permissões.

### Serviços

- Cadastro de serviços;
- Consulta de serviços;
- Atualização de serviços;
- Exclusão de serviços;
- Controle de serviços ativos.

### Agendamentos

- Criação de agendamentos;
- Consulta de agendamentos;
- Associação entre usuário e serviço;
- Definição de data e horário;
- Adição de observações;
- Cancelamento de agendamentos.

### APIs

- API RESTful utilizando Express;
- API GraphQL utilizando Apollo Server.

---

## 🛠️ Tecnologias utilizadas

### Backend

- Node.js
- Express.js

### Banco de dados

- MongoDB
- Mongoose

### Serviços WEB

- RESTful API
- GraphQL
- Apollo Server

### Segurança

- JWT (JSON Web Token)
- bcrypt

### Frontend

- React

> O Frontend será desenvolvido durante a Fase 2 do projeto.

---

## 🏗️ Arquitetura

A aplicação foi planejada utilizando a seguinte arquitetura:

```text
                    ┌───────────────────┐
                    │      REACT        │
                    │     FRONTEND      │
                    └─────────┬─────────┘
                              │
                         HTTP / API
                              │
                    ┌─────────▼─────────┐
                    │   NODE.JS +       │
                    │     EXPRESS       │
                    │     BACKEND       │
                    └───────┬───┬───────┘
                            │   │
                       REST│   │GraphQL
                            │   │
                            └───┬───┘
                                │
                       ┌────────▼────────┐
                       │     MONGODB     │
                       │     DATABASE    │
                       └─────────────────┘

                         JWT
                  Autenticação e autorização
                  
📂 Estrutura do projeto

              agenda-facil/
          │
          ├── src/
          │   │
          │   ├── config/
          │   │   └── database.js
          │   │
          │   ├── controllers/
          │   │   ├── usuarioController.js
          │   │   ├── authController.js
          │   │   ├── servicoController.js
          │   │   └── agendamentoController.js
          │   │
          │   ├── graphql/
          │   │   ├── schema.js
          │   │   ├── resolvers.js
          │   │   └── graphqlServer.js
          │   │
          │   ├── middleware/
          │   │   └── authMiddleware.js
          │   │
          │   ├── models/
          │   │   ├── Usuario.js
          │   │   ├── Servico.js
          │   │   └── Agendamento.js
          │   │
          │   ├── routes/
          │   │   ├── usuarioRoutes.js
          │   │   ├── authRoutes.js
          │   │   ├── servicoRoutes.js
          │   │   └── agendamentoRoutes.js
          │   │
          │   └── server.js
          │
          ├── .env
          ├── .env.example
          ├── .gitignore
          ├── package.json
          ├── package-lock.json
          └── README.md


    
