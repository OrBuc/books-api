import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:3001/api/books";

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(BASE_URL);
        setBooks(res.data);
      } catch (err) {
        setError(err.message || "אירעה שגיאה בשליפת הספרים");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, []);

  if (loading) {
    return <p>טוען ספרים...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>שגיאה: {error}</p>;
  }

  if (books.length === 0) {
    return <p>אין ספרים במסד הנתונים.</p>;
  }

  return (
    <div style={{ padding: "1rem" }}>
      <h1>רשימת ספרים</h1>
      <ul>
        {books.map((book) => (
          <li key={book._id}>
            <strong>{book.title}</strong> – {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
