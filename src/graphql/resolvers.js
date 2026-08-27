import Usuario from "../models/Usuario.js";
import Servico from "../models/Servico.js";
import Agendamento from "../models/Agendamento.js";

export const resolvers = {

    Query: {

        usuarios: async () => {

            const usuarios = await Usuario
                .find()
                .select("-senha");

            return usuarios.map(usuario => ({
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }));
        },


        servicos: async () => {

            return await Servico.find();
        },


        agendamentos: async (_, __, context) => {

            if (!context.usuario) {
                throw new Error("Usuário não autenticado.");
            }

            let filtro = {};

            if (context.usuario.tipo === "CLIENTE") {
                filtro.usuario = context.usuario.id;
            }

            const agendamentos = await Agendamento
                .find(filtro)
                .populate("usuario", "-senha")
                .populate("servico");

            return agendamentos.map(agendamento => ({
                id: agendamento._id,
                usuario: agendamento.usuario,
                servico: agendamento.servico,
                data: agendamento.data.toISOString(),
                horario: agendamento.horario,
                status: agendamento.status,
                observacao: agendamento.observacao
            }));
        }

    }

};