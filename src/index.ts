import { PrismaClient } from "@prisma/client";
import express from "express";

const prismaClient = new PrismaClient();

const app = express();

app.get("/", async (req, res) => {
  try {
    const data = await prismaClient.user.findMany();
    res.json({ data });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch users" });
  }
});

app.post("/", async (req, res) => {
  try {
    const user = await prismaClient.user.create({
      data: {
        username: Math.random().toString(),
        password: Math.random().toString(),
      },
    });
    res.json({ message: "User created", user });
  } catch (error) {
    res.status(500).json({ error: "Failed to create user" });
  }
});

app.listen(3000);