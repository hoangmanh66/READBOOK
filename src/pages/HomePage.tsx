import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import AuthorSection from "../components/AuthorSection";
import DiscussionSection from "../components/DiscussionSection";
import "../css/HomePage.css";
import { useHomePage } from "../hooks/useHomePage";
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    handleSearch,
    comments,
    newComment,
    setNewComment,
    handleAddComment,
    bookSections,
    searchResults
  } = useHomePage();

  const navigate = useNavigate();

  const handleBookClick = (book: {
    name: string;
    image: string;
    description?: string;
    author?: string;
    chapters?: any[];
  }) => {
    console.log("Book clicked:", book); // Debug
    navigate("/book-detail", { state: book });
  };

  return (
    <div className="home-container">
      <Header />
      <main className="main-content">
        <div className="content-wrapper">
          <LeftSidebar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSearchClick={handleSearch}
            bookSections={bookSections}
          />

          <div className="mid-content">
            <section className="intro">
              <h2>Khám phá thế giới tri thức</h2>
              <p>Kho sách trực tuyến miễn phí - Đọc mọi lúc, mọi nơi</p>
            </section>

            {/* Hiển thị kết quả tìm kiếm nếu có */}
            {searchResults.length > 0 ? (
              <div className="book-list">
                {searchResults.map((book, idx) => (
                  <div key={idx} className="book" onClick={() => handleBookClick(book)}>
                    <img src={book.image} alt={book.name} />
                    <p>{book.name}</p>
                  </div>
                ))}
              </div>
            ) : (
              <section className="book-sections">
                {bookSections.map((section, idx) => (
                  <div key={idx} className="book-category">
                    <h3>{section.title}</h3>
                    <div className="book-list">
                      {section.books.map((book, bookIdx) => (
                        <div key={bookIdx} className="book" onClick={() => handleBookClick(book)}>
                          <img src={book.image} alt={book.name} />
                          <p>{book.name}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </section>
            )}

            <DiscussionSection
              comments={comments}
              newComment={newComment}
              onNewCommentChange={setNewComment}
              onAddComment={handleAddComment}
            />

            <AuthorSection />
          </div>

          <RightSidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
