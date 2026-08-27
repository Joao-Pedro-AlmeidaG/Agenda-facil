import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema(
    {
        nome: {
            type: String,
            required: true
        },

        email: {
            type: String,
            required: true,
            unique: true
        },

        senha: {
            type: String,
            required: true
        },

        tipo: {
            type: String,
            enum: ["CLIENTE", "FUNCIONARIO", "ADMIN"],
            default: "CLIENTE"
        }
    },
    {
        timestamps: true
    }
);

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;