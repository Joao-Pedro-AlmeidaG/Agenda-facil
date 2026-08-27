import express from "express";
import { autenticar } from "../middleware/authMiddleware.js";
import {
    cadastrarUsuario,
    listarUsuarios,
    buscarUsuarioPorId,
    atualizarUsuario,
    excluirUsuario
} from "../controllers/usuarioController.js";

const router = express.Router();

router.post("/", cadastrarUsuario);

router.get("/", autenticar, listarUsuarios);

router.get("/:id", buscarUsuarioPorId);

router.put("/:id", atualizarUsuario);

router.delete("/:id", excluirUsuario);

export default router;