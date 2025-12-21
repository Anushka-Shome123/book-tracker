import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000/api/books";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  const addBook = async () => {
    if (!title || !author) return;

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author })
    });

    const newBook = await res.json();
    setBooks([...books, newBook]);
    setTitle("");
    setAuthor("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Book Tracker</h1>

      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Book Title"
      />
      <input
        value={author}
        onChange={e => setAuthor(e.target.value)}
        placeholder="Book Author"
      />
      <button onClick={addBook}>Add book</button>

      <ul>
        {books.map(book => (
          <li key={book.id}>{book.title} -- {book.author}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;

