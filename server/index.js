const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// TEMP in-memory data
let books = [
  { id: 1, title: "Harry Potter and the Chamber of Secrets", author: "J.K. Rowling" }
];

// GET all books
app.get("/api/books", (req, res) => {
  res.json(books);
});

// POST new book
app.post("/api/books", (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    return res.status(400).json({ error: "Title and author is required" });
  }

  const newBook = {
    id: Date.now(),
    title,
    author
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
if (!title.trim() || !author.trim()) {
  alert("Please enter both title and author");
  return;
}
const addBook = async () => {
  await fetch("/add", );
  fetchBooks();  // re-load list
}


