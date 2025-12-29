<header className="header">
  <h1>My Book Tracker</h1>
</header>
import { useState } from "react";

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [coverUrl, setCoverUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !author) {
      alert("Enter both title and author");
      return;
    }

    await onAdd({ title, author, coverUrl });

    setTitle("");
    setAuthor("");
    setCoverUrl("");
  };

  return (
     <form className="book-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="text"
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <input
        type="text"
        placeholder="Cover Image URL (optional)"
        value={coverUrl}
        onChange={(e) => setCoverUrl(e.target.value)}
      />

      <button type="submit">Add Book</button>
    </form>
  );
}
function BookList({ books }) {
  return (
    <div className="book-grid">
      {books.map((book) => (
        <div key={book._id} className="book-card">
          {book.coverUrl && (
            <img src={book.coverUrl} alt={book.title} className="book-cover" />
          )}
          <h3>{book.title}</h3>
          <p>{book.author}</p>
        </div>
      ))}
    </div>
  );
}


