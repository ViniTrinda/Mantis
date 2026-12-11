import path from "node:path";
import express from "express";
import cors from "cors";
import { connectToMongoDB } from "./connect.js";

const app = express();
app.use(cors());

// Serve os arquivos estáticos da pasta do projeto (ex.: index.html, functions.js, src/)
app.use(express.static(path.resolve(".")));


const client = await connectToMongoDB();

app.get("/api/prods", async (req, res) => {
  try {
    const db = client.db("Mantis");
    const docs = await db.collection("prods").find({}).toArray();

    let oversized = [];
    let compress = [];

    for (const doc of docs) {
      const fonte = doc.prods ?? doc.concepts ?? doc;
      if (Array.isArray(fonte.oversized)) {
        oversized = oversized.concat(fonte.oversized);
      }
      if (Array.isArray(fonte.compress)) {
        compress = compress.concat(fonte.compress);
      }
    }

    res.json({ oversized, compress });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar produtos" });
  }
});

app.listen(3000, () => {
  console.log("Site e API rodando em http://localhost:3000");
});