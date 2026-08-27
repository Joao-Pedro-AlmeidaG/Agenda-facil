import bcrypt from "bcryptjs";
import Usuario from "../models/Usuario.js";

export async function cadastrarUsuario(req, res) {
    try {
        const { nome, email, senha, tipo } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: "Nome, email e senha são obrigatórios."
            });
        }

        const usuarioExistente = await Usuario.findOne({ email });

        if (usuarioExistente) {
            return res.status(400).json({
                mensagem: "Este email já está cadastrado."
            });
        }

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const usuario = await Usuario.create({
            nome,
            email,
            senha: senhaCriptografada,
            tipo
        });

        res.status(201).json({
            mensagem: "Usuário cadastrado com sucesso!",
            usuario: {
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao cadastrar usuário."
        });
    }
}


export async function listarUsuarios(req, res) {
    try {
        const usuarios = await Usuario.find().select("-senha");

        res.status(200).json(usuarios);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar usuários."
        });
    }
}


export async function buscarUsuarioPorId(req, res) {
    try {
        const { id } = req.params;

        const usuario = await Usuario.findById(id).select("-senha");

        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado."
            });
        }

        res.status(200).json(usuario);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar usuário."
        });
    }
}


export async function atualizarUsuario(req, res) {
    try {
        const { id } = req.params;
        const { nome, email, senha, tipo } = req.body;

        const usuario = await Usuario.findById(id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado."
            });
        }

        if (nome) {
            usuario.nome = nome;
        }

        if (email) {
            usuario.email = email;
        }

        if (tipo) {
            usuario.tipo = tipo;
        }

        if (senha) {
            usuario.senha = await bcrypt.hash(senha, 10);
        }

        await usuario.save();

        res.status(200).json({
            mensagem: "Usuário atualizado com sucesso!",
            usuario: {
                id: usuario._id,
                nome: usuario.nome,
                email: usuario.email,
                tipo: usuario.tipo
            }
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao atualizar usuário."
        });
    }
}


export async function excluirUsuario(req, res) {
    try {
        const { id } = req.params;

        const usuario = await Usuario.findByIdAndDelete(id);

        if (!usuario) {
            return res.status(404).json({
                mensagem: "Usuário não encontrado."
            });
        }

        res.status(200).json({
            mensagem: "Usuário excluído com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao excluir usuário."
        });
    }
}