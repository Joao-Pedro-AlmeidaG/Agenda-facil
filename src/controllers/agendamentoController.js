import Agendamento from "../models/Agendamento.js";
import Servico from "../models/Servico.js";


export async function criarAgendamento(req, res) {
    try {
        const { servico, data, horario, observacao } = req.body;

        if (!servico || !data || !horario) {
            return res.status(400).json({
                mensagem: "Serviço, data e horário são obrigatórios."
            });
        }

        const servicoExiste = await Servico.findById(servico);

        if (!servicoExiste) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });
        }

        if (!servicoExiste.ativo) {
            return res.status(400).json({
                mensagem: "Este serviço não está disponível."
            });
        }

        const conflito = await Agendamento.findOne({
            servico,
            data: new Date(data),
            horario,
            status: {
                $in: ["AGENDADO", "CONFIRMADO"]
            }
        });

        if (conflito) {
            return res.status(400).json({
                mensagem: "Este horário já está ocupado."
            });
        }

        const agendamento = await Agendamento.create({
            usuario: req.usuario.id,
            servico,
            data,
            horario,
            observacao
        });

        const resultado = await Agendamento.findById(
            agendamento._id
        )
            .populate("usuario", "-senha")
            .populate("servico");

        res.status(201).json({
            mensagem: "Agendamento realizado com sucesso!",
            agendamento: resultado
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao criar agendamento."
        });
    }
}



export async function listarAgendamentos(req, res) {
    try {
        let filtro = {};

     
        if (req.usuario.tipo === "CLIENTE") {
            filtro.usuario = req.usuario.id;
        }

        const agendamentos = await Agendamento.find(filtro)
            .populate("usuario", "-senha")
            .populate("servico")
            .sort({ data: 1 });

        res.status(200).json(agendamentos);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar agendamentos."
        });
    }
}



export async function cancelarAgendamento(req, res) {
    try {
        const { id } = req.params;

        const agendamento = await Agendamento.findById(id);

        if (!agendamento) {
            return res.status(404).json({
                mensagem: "Agendamento não encontrado."
            });
        }


        if (
            req.usuario.tipo === "CLIENTE" &&
            agendamento.usuario.toString() !== req.usuario.id
        ) {
            return res.status(403).json({
                mensagem: "Você não pode cancelar este agendamento."
            });
        }

        agendamento.status = "CANCELADO";

        await agendamento.save();

        res.status(200).json({
            mensagem: "Agendamento cancelado com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao cancelar agendamento."
        });
    }
}