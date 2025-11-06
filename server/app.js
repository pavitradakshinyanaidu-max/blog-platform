const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");
const marked = require("marked");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Connect to the database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// test route
app.get("/", (req, res) => {
  res.send("Blog API is working ✅");
});

// publish a blog
app.post("/publish", async (req, res) => {
  try {
    const { title, markdown } = req.body;
    const html = marked.parse(markdown);
    await pool.query("INSERT INTO posts (title, content) VALUES ($1, $2)", [
      title,
      html,
    ]);
    res.send("Blog published!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error publishing");
  }
});

// get all blogs
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM posts ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).send("Error fetching posts");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
