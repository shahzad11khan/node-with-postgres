const express = require("express");
const jwt = require("jsonwebtoken");
const Connection = require("../config/db");

const router = express.Router();

// Login user and return token
router.post("/login", async (req, res) => {
  const { email } = req.body;

  try {
    const result = await Connection.query("SELECT * FROM users WHERE email = $1", [email]);
    const user = result.rows[0];

    if (!user) return res.status(400).json({ message: "User not found" });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.SECRET_KEY, {
      expiresIn: "1h",
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
