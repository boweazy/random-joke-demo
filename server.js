const express = require("express");
const path = require("path");
const app = express();
const port = process.env.PORT || 5000;
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/joke", async (_req, res) => {
  try {
    const r = await fetch("https://official-joke-api.appspot.com/random_joke");
    if (!r.ok) return res.status(502).json({ error: "Upstream API error" });
    res.json(await r.json());
  } catch (e) {
    res.status(500).json({ error: e.message || "Unknown error" });
  }
});
app.get("/health", (_req, res) => res.json({ ok: true }));
app.listen(port, () => console.log(`Random Joke Generator on http://localhost:${port}`));
