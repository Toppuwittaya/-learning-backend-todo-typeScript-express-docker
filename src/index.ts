import express from "express";
import cors from "cors";
import { PrismaClient } from "@prisma/client";
import * as dotenv from "dotenv";

const envPath = process.env.NODE_ENV === "production" ? ".env.production" : ".env";
dotenv.config({ path: envPath });
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("envPath:", envPath);
const app = express();
const prisma = new PrismaClient();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/todos", async (_, res) => {
    const todos = await prisma.todo.findMany();
    res.json(todos);
});

app.post("/todos", async (req, res) => {
    const { title } = req.body;
    const todo = await prisma.todo.create({ data: { title } });
    res.json(todo);
});

app.put("/todos/:id", async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const todo = await prisma.todo.update({
        where: { id: Number(id) },
        data: { completed },
    });
    res.json(todo);
});

app.delete("/todos/:id", async (req, res) => {
    const { id } = req.params;
    await prisma.todo.delete({ where: { id: Number(id) } });
    res.sendStatus(204);
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`✅ Backend running on port ${port}`));
