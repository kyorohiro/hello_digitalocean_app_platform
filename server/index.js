// server/index.js
import express from "express";
const app = express();
const PORT = process.env.PORT || 10000;

app.get("/healthz", (_, r) => r.type("text").send("ok"));
app.get("/api/hello",  (_, r) => r.json({ ok: true, message: "Hello from API" }));

app.listen(PORT, () => console.log("listening on", PORT));

