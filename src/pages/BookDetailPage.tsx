import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import "../css/HomePage.css";
import { useGlobalSearch } from "../hooks/useGlobalSearch";

interface Chapter {
  title: string;
  content?: string;
  pages?: string[];
}

interface BookDetail {
  name: string;
  image: string;
  description?: string;
  author?: string;
  chapters?: Chapter[];
}

const BookDetailPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [book, setBook] = useState<BookDetail | null>(null);
  const [searchInput, setSearchInput] = useState("");
  const { handleSearchRedirect } = useGlobalSearch();

  useEffect(() => {
    const stateBook = location.state as BookDetail | undefined;

    if (stateBook?.name) {
      setBook(stateBook);
      localStorage.setItem("lastBookDetail", JSON.stringify(stateBook));
    } else {
      const saved = localStorage.getItem("lastBookDetail");
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as BookDetail;
          setBook(parsed);
        } catch (e) {
          console.error("Không thể đọc dữ liệu từ localStorage", e);
        }
      }
    }
  }, [location.state]);

  if (!book) {
    return (
      <div className="home-container">
        <Header />
        <main className="main-content">
          <div className="content-wrapper">
            <div className="mid-content">
              <h2>Không tìm thấy thông tin sách.</h2>
              <button className="view-more" onClick={() => navigate("/")}>← Quay lại trang chủ</button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const bookSlug = book.name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "");

  return (
    <div className="home-container">
      <Header />
      <main className="main-content">
        <div className="content-wrapper">
          <LeftSidebar
            searchQuery={searchInput}
            onSearchChange={setSearchInput}
            onSearchClick={() => handleSearchRedirect(searchInput)}
            bookSections={[]}
          />

          <div className="mid-content">
            <div className="book-detail-box">
              <h2 className="book-detail-title">{book.name}</h2>
              <div className="book-detail-content">
                <img src={book.image} alt={book.name} className="book-detail-image" />
                <div className="book-detail-info">
                  {book.author && <p><strong>Tác giả:</strong> {book.author}</p>}
                  {book.description && <p><strong>Mô tả:</strong> {book.description}</p>}
                  {book.chapters && book.chapters.length > 0 ? (
                    <>
                      <h4>Danh sách chương:</h4>
                      <ul className="chapter-list">
                        {book.chapters.map((chapter, index) => (
                          <li key={index}>
                            <Link
                              to={`/book-detail/${bookSlug}/chapter/${index}/page/0`}
                              state={book}
                              className="chapter-link"
                            >
                              {chapter.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <p><em>Hiện tại chưa có chương sách.</em></p>
                  )}
                </div>
              </div>
              <button className="view-more" onClick={() => navigate(-1)}>← Quay lại</button>
            </div>
          </div>

          <RightSidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookDetailPage;
