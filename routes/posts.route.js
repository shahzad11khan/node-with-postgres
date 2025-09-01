const express = require("express");
const Connection = require("../config/db");
const auth = require("../middleware/auth");

const router = express.Router();

// Create post (only logged-in users)
router.post("/", auth, async (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id; 
  console.log(req.user,req.body);

  try {
    const result = await Connection.query(
      "INSERT INTO posts (title, content, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title, content, userId]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all posts
router.get("/", async (req, res) => {
  try {
    const result = await Connection.query(
      "SELECT p.*, u.name AS author FROM posts p JOIN users u ON p.user_id = u.id ORDER BY p.id DESC"
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
