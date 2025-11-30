import React from "react";
import "../css/BookSection.css";
import "../css/HomePage.css";

interface Book {
  name: string;
  image: string;
}

interface BookSectionProps {
  title: string;
  books: Book[];
  onBookClick: (book: Book) => void;
}

const BookSection: React.FC<BookSectionProps> = ({ title, books, onBookClick }) => {
  return (
    <div className="book-section">
      <h3 className="section-title">{title}</h3>
      <div className="book-list">
        {books.map((book, index) => (
          <div
            key={index}
            className="book-card"
            onClick={() => onBookClick(book)}
            style={{ cursor: "pointer" }}
          >
            <img src={book.image} alt={book.name} className="book-image" />
            <p className="book-name">{book.name}</p>
          </div>
        ))}
      </div>

      <button className="view-more" onClick={() => alert(`Xem thêm sách trong mục "${title}"`)}>
        Xem thêm
      </button>
    </div>
  );
};

export default BookSection;
