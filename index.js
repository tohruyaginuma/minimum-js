// index.js
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// middleware (optional: parse JSON bodies)
app.use(express.json());

// routes
app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

// health check (optional)
app.get("/health", (req, res) => res.json({ ok: true }));

// start server
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});