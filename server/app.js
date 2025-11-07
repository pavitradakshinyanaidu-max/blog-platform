// Import required modules
const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

// Initialize app
const app = express();
app.use(cors()); // ✅ Allow all requests (frontend + backend communication)
app.use(express.json());

// PostgreSQL Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// ✅ Test Route
app.get("/", (req, res) => {
  res.send("✅ Blog API is working perfectly!");
});

// ✅ Publish Blog Endpoint
app.post("/publish", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required!" });
    }

    const result = await pool.query(
      "INSERT INTO blogs (title, content) VALUES ($1, $2) RETURNING *",
      [title, content]
    );

    res.status(201).json({
      message: "✅ Blog Published Successfully!",
      blog: result.rows[0],
    });
  } catch (error) {
    console.error("Error publishing blog:", error);
    res.status(500).json({ message: "❌ Failed to publish blog!" });
  }
});

// ✅ Get All Blogs Endpoint
app.get("/posts", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM blogs ORDER BY id DESC");
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching posts:", error);
    res.status(500).json({ message: "❌ Failed to fetch posts!" });
  }
});

// ✅ Server Port
const PORT = process.env.PORT || 10000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
