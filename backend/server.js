const express = require("express");
const cors = require("cors");
const path = require("path");
const { pickMockBreaches } = require("./breachService");
const { getAdvice } = require("./adviceService");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

const PORT = 3000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.post("/api/check-breach", (req, res) => {
  const email = (req.body.email || "").trim();

  if (!EMAIL_RE.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }

  const breaches = pickMockBreaches(email);
  const advice = getAdvice(breaches);

  res.json({ email, breaches, advice });
});

app.listen(PORT, () => {
  console.log(`Breach Notifier running at http://localhost:${PORT}`);
});