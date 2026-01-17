const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.use(express.static("public"));

/**
 * SEARCH MOVIES BY TITLE
 * GET /movies/search?q=inception
 */
app.get("/movies/search", async (req, res) => {
  const { q } = req.query;

  if (!q) {
    return res.json([]);
  }

  try {
    const db = await connectDB();
    const movies = await db.collection("movies")
      .find({ title: { $regex: q, $options: "i" } })
      .toArray();
      

    res.json(movies);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch movies" });
  }
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});
