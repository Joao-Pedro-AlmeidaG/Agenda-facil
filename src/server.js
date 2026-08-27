import express from "express";
import dotenv from "dotenv";

import { conectarBanco } from "./config/database.js";

import usuarioRoutes from "./routes/usuarioRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import servicoRoutes from "./routes/servicoRoutes.js";
import agendamentoRoutes from "./routes/agendamentoRoutes.js";

import { configurarGraphQL } from "./graphql/graphqlServer.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);
app.use("/servicos", servicoRoutes);
app.use("/agendamentos", agendamentoRoutes);

app.get("/", (req, res) => {
    res.json({
        mensagem: "API AgendaFácil funcionando!"
    });
});

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {

    await conectarBanco();

    await configurarGraphQL(app);

    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    });
}

iniciarServidor();