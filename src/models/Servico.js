import mongoose from "mongoose";

const servicoSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true,
            trim: true
        },

        descricao: {
            type: String,
            required: true,
            trim: true
        },

        preco: {
            type: Number,
            required: true,
            min: 0
        },

        duracao: {
            type: Number,
            required: true,
            min: 1
        },

        ativo: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

const Servico =
    mongoose.models.Servico ||
    mongoose.model("Servico", servicoSchema);

export default Servico;