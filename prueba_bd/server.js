import express from "express";
import { createClient } from "@libsql/client";

const app = express();
const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

app.use(express.static("public"));

app.get("/api/productos", async (req, res) => {
  const resultado = await db.execute("SELECT * FROM Products");
  res.json(resultado.rows);
});

const PORT = process.env.PORT || 3000;
// PARA VERCEL:
app.get("/", (req, res) => {
  res.redirect("/index.html");
});
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
