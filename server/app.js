// Pavitra Dakshinya’s Cloud Blog Platform Backend
// Using Neon PostgreSQL Database and Render Deployment

const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);
app.use(express.json());

// ✅ Connect to Pavitra’s Database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// ✅ Check API
app.get("/", (req, res) => {
  res.send("✅ Pavitra Dakshinya’s Blog API Connected Successfully!");
});

// ✅ Publish Blog API
app.post("/publish", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content required!" });
    }

    const result = await pool.query(
      "INSERT INTO pavitra_blogs (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );

    res.status(201).json({
      message: "✅ Pavitra’s Blog Published Successfully!",
      blog: result.rows[0],
    });
  } catch (err) {
    console.error("❌ Publish Error:", err);
    res.status(500).json({ message: "❌ Pavitra’s Blog Failed to Publish!" });
  }
});

// ✅ Fetch Blogs
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM pavitra_blogs ORDER BY id DESC");
    res.json(result.rows);
  } catch (err) {
    console.error("❌ Fetch Error:", err);
    res.status(500).json({ message: "❌ Pavitra’s Blog Failed to Fetch!" });
  }
});

const PORT = process.env.PORT || 10000;
app.listen(PORT, () =>
  console.log(`🚀 Pavitra’s Server Running on Port ${PORT}`)
);
