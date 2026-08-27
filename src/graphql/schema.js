export const typeDefs = `#graphql

    type Usuario {
        id: ID!
        nome: String!
        email: String!
        tipo: String!
    }

    type Servico {
        id: ID!
        nome: String!
        descricao: String!
        preco: Float!
        duracao: Int!
        ativo: Boolean!
    }

    type Agendamento {
        id: ID!
        usuario: Usuario
        servico: Servico
        data: String!
        horario: String!
        status: String!
        observacao: String
    }

    type Query {
        usuarios: [Usuario]
        servicos: [Servico]
        agendamentos: [Agendamento]
    }

`;