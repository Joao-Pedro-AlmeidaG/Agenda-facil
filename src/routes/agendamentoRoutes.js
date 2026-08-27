import express from "express";

import {
    criarAgendamento,
    listarAgendamentos,
    cancelarAgendamento
} from "../controllers/agendamentoController.js";

import { autenticar, permitir } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
    "/",
    autenticar,
    permitir("CLIENTE", "ADMIN", "FUNCIONARIO"),
    criarAgendamento
);

router.get(
    "/",
    autenticar,
    listarAgendamentos
);

router.put(
    "/:id/cancelar",
    autenticar,
    cancelarAgendamento
);

export default router;