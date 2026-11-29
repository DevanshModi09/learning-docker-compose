import { PrismaClient } from "@prisma/client";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const prismaClient = new PrismaClient();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/users", async (req, res) => {
  try {
    const data = await prismaClient.user.findMany();
    res.json({ data });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/api/users", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) {
      res.status(400).json({ error: "username and password are required" });
      return;
    }
    const user = await prismaClient.user.create({
      data: { username, password },
    });
    res.json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.delete("/api/users/:id", async (req, res) => {
  try {
    await prismaClient.user.delete({ where: { id: req.params.id } });
    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));