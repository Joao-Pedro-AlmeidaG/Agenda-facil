import Servico from "../models/Servico.js";

export async function cadastrarServico(req, res) {
    try {
        const { nome, descricao, preco, duracao } = req.body;

        if (!nome || !descricao || preco === undefined || !duracao) {
            return res.status(400).json({
                mensagem: "Nome, descrição, preço e duração são obrigatórios."
            });
        }

        const servico = await Servico.create({
            nome,
            descricao,
            preco,
            duracao
        });

        res.status(201).json({
            mensagem: "Serviço cadastrado com sucesso!",
            servico
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao cadastrar serviço."
        });
    }
}


export async function listarServicos(req, res) {
    try {
        const servicos = await Servico.find();

        res.status(200).json(servicos);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar serviços."
        });
    }
}


export async function buscarServicoPorId(req, res) {
    try {
        const { id } = req.params;

        const servico = await Servico.findById(id);

        if (!servico) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });
        }

        res.status(200).json(servico);

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao buscar serviço."
        });
    }
}


export async function atualizarServico(req, res) {
    try {
        const { id } = req.params;

        const { nome, descricao, preco, duracao, ativo } = req.body;

        const servico = await Servico.findById(id);

        if (!servico) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });
        }

        if (nome !== undefined) {
            servico.nome = nome;
        }

        if (descricao !== undefined) {
            servico.descricao = descricao;
        }

        if (preco !== undefined) {
            servico.preco = preco;
        }

        if (duracao !== undefined) {
            servico.duracao = duracao;
        }

        if (ativo !== undefined) {
            servico.ativo = ativo;
        }

        await servico.save();

        res.status(200).json({
            mensagem: "Serviço atualizado com sucesso!",
            servico
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao atualizar serviço."
        });
    }
}


export async function excluirServico(req, res) {
    try {
        const { id } = req.params;

        const servico = await Servico.findByIdAndDelete(id);

        if (!servico) {
            return res.status(404).json({
                mensagem: "Serviço não encontrado."
            });
        }

        res.status(200).json({
            mensagem: "Serviço excluído com sucesso!"
        });

    } catch (erro) {
        console.error(erro);

        res.status(500).json({
            mensagem: "Erro ao excluir serviço."
        });
    }
}