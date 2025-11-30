import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import { useNavigate } from "react-router-dom";
import "../css/HomePage.css";

interface BookItem {
  name: string;
  image: string;
  author?: string;
  lastReadChapter?: number;
  lastReadPage?: number;
}

const ReadingHistoryPage: React.FC = () => {
  const [history, setHistory] = useState<BookItem[]>([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = localStorage.getItem("readingHistory");
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error("Lỗi khi đọc lịch sử từ localStorage:", e);
      }
    }
  }, []);

  const handleBookClick = (book: BookItem) => {
    const slug = book.name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");

    const chapter = book.lastReadChapter ?? 0;
    const page = book.lastReadPage ?? 0;

    navigate(`/book-detail/${slug}/chapter/${chapter}/page/${page}`, {
      state: book,
    });
  };

  const filteredHistory = history.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-container">
      <Header />
      <main className="main-content">
        <div className="content-wrapper">
          <LeftSidebar
            searchQuery={search}
            onSearchChange={setSearch}
            onSearchClick={() => {}}
            bookSections={[]}
          />
          <div className="mid-content">
            <h2>Lịch sử đọc sách</h2>
            {filteredHistory.length === 0 ? (
              <p>Chưa có sách nào trong lịch sử đọc.</p>
            ) : (
              <div className="book-list">
                {filteredHistory.map((book, idx) => (
                  <div key={idx} className="book" onClick={() => handleBookClick(book)}>
                    <img src={book.image} alt={book.name} />
                    <p>{book.name}</p>
                    {book.lastReadChapter !== undefined && (
                      <p style={{ fontSize: "0.9rem", color: "#666" }}>
                        Đọc đến chương {book.lastReadChapter + 1}, trang {book.lastReadPage! + 1}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <RightSidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ReadingHistoryPage;
