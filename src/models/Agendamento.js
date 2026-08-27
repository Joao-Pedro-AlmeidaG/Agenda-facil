import mongoose from "mongoose";

const agendamentoSchema = new mongoose.Schema(
    {
        usuario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Usuario",
            required: true
        },

        servico: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Servico",
            required: true
        },

        data: {
            type: Date,
            required: true
        },

        horario: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: [
                "AGENDADO",
                "CONFIRMADO",
                "CANCELADO",
                "CONCLUIDO"
            ],
            default: "AGENDADO"
        },

        observacao: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

const Agendamento = mongoose.model(
    "Agendamento",
    agendamentoSchema
);

export default Agendamento;