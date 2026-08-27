import express from "express";

import {
    cadastrarServico,
    listarServicos,
    buscarServicoPorId,
    atualizarServico,
    excluirServico
} from "../controllers/servicoController.js";

import { autenticar, permitir } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    autenticar,
    permitir("ADMIN", "FUNCIONARIO"),
    cadastrarServico
);

router.get("/", listarServicos);

router.get("/:id", buscarServicoPorId);

router.put(
    "/:id",
    autenticar,
    permitir("ADMIN", "FUNCIONARIO"),
    atualizarServico
);

router.delete(
    "/:id",
    autenticar,
    permitir("ADMIN"),
    excluirServico
);

export default router;