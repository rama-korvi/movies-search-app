const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://localhost:27017");
let db;

async function connectDB() {
  if (!db) {
    await client.connect();
    db = client.db("moviesDB");
    console.log("MongoDB connected");
  }
  return db;
}

module.exports = connectDB;
