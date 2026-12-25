import express from "express";
import { sendPush } from "./push.js";

const { API_KEY, PORT = 3000 } = process.env;
if (!API_KEY) throw new Error("Set API_KEY in .env");

const app = express();

// Without this, anyone who finds the URL could send notifications as you.
app.use((req, res, next) => {
  if (req.get("x-api-key") !== API_KEY) return res.status(401).json({ error: "Wrong API key" });
  next();
});
app.use(express.json());

app.post("/send", async (req, res) => {
  const { tokens, title, body, data } = req.body ?? {};

  if (!Array.isArray(tokens) || !tokens.length || typeof title !== "string" || typeof body !== "string") {
    return res.status(400).json({ error: "tokens (array), title and body are required" });
  }

  res.json({ results: await sendPush(tokens, { title, body, data }) });
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Push backend running on port ${PORT}`);
});
