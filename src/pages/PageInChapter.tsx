import React, { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import LeftSidebar from "../components/LeftSidebar";
import RightSidebar from "../components/RightSidebar";
import "../css/HomePage.css";
import { useGlobalSearch } from "../hooks/useGlobalSearch";

interface PageInChapterParams {
  chapterIndex?: string;
  bookSlug?: string;
  pageIndex?: string;
}

interface BookData {
  name: string;
  image: string;
  author?: string;
  chapters: {
    title: string;
    pages: string[];
  }[];
}

const PageInChapter: React.FC = () => {
  const { bookSlug, chapterIndex, pageIndex } = useParams<PageInChapterParams>();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { handleSearchRedirect } = useGlobalSearch();

  const [book, setBook] = useState<BookData | null>(state as BookData | null);
  const [searchInput, setSearchInput] = useState("");

  const chapterIdx = parseInt(chapterIndex || "0", 10);
  const pageIdx = parseInt(pageIndex || "0", 10);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!book) {
      fetch("/DataFake/listbook.json")
        .then((res) => res.json())
        .then((data) => {
          const allBooks = data?.flatMap((section: any) => section?.books || []);
          const found = allBooks.find(
            (b: any) =>
              b.name
                .toLowerCase()
                .normalize("NFD")
                .replace(/\u0300-\u036f/g, "")
                .replace(/\s+/g, "-")
                .replace(/[^\w-]+/g, "") === bookSlug
          );
          if (found) {
            setBook({
              name: found.name,
              image: found.image,
              author: found.author,
              chapters: found.chapters
            });
          }
        })
        .catch((err) => console.error("Lỗi khi fetch listbook:", err));
    }
  }, [book, bookSlug]);

  // Save reading history
  useEffect(() => {
    if (book && book.image) {
      const saved = JSON.parse(localStorage.getItem("readingHistory") || "[]");
      const updated = [
        ...saved.filter((b: any) => b.name !== book.name),
        {
          name: book.name,
          image: book.image,
          author: book.author,
          lastReadChapter: chapterIdx,
          lastReadPage: pageIdx,
        },
      ];
      localStorage.setItem("readingHistory", JSON.stringify(updated));
    }
  }, [book, chapterIdx, pageIdx]);

  if (!book || !book.chapters || !book.chapters[chapterIdx]) {
    return (
      <div className="home-container">
        <Header />
        <main className="main-content">
          <div className="content-wrapper">
            <div className="mid-content">
              <h2>Không tìm thấy chương sách.</h2>
              <button className="view-more" onClick={() => navigate("/")}>← Quay lại trang chủ</button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const chapter = book.chapters[chapterIdx];
  const totalPages = chapter.pages.length;

  if (!chapter.pages || !chapter.pages[pageIdx]) {
    return (
      <div className="home-container">
        <Header />
        <main className="main-content">
          <div className="content-wrapper">
            <div className="mid-content">
              <h2>Không tìm thấy trang sách.</h2>
              <button className="view-more" onClick={() => navigate(-1)}>← Quay lại chương</button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const goToPage = (newIndex: number) => {
    if (newIndex >= 0 && newIndex < totalPages) {
      navigate(`/book-detail/${bookSlug}/chapter/${chapterIdx}/page/${newIndex}`, {
        state: book
      });
    } else if (newIndex >= totalPages) {
      const nextChapter = chapterIdx + 1;
      if (book.chapters[nextChapter]) {
        navigate(`/book-detail/${bookSlug}/chapter/${nextChapter}/page/0`, {
          state: book
        });
      }
    }
  };

  const goToChapterStart = () => {
    navigate(`/book-detail/${bookSlug}/chapter/${chapterIdx}/page/0`, {
      state: book
    });
  };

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
            <h2 style={{ color: "#104E8B" }}>{chapter.title}</h2>
            <p style={{ marginTop: "20px", lineHeight: "1.6" }}>{chapter.pages[pageIdx]}</p>

            <div style={{ display: "flex", justifyContent: "space-between", marginTop: "30px" }}>
              <button
                className="view-more"
                onClick={() => goToPage(pageIdx - 1)}
                disabled={pageIdx === 0}
              >
                ← Trang trước
              </button>

              <span style={{ alignSelf: "center" }}>
                Trang {pageIdx + 1} / {totalPages}
              </span>

              <button className="view-more" onClick={() => goToPage(pageIdx + 1)}>
                Trang sau →
              </button>
            </div>

            <div style={{ marginTop: "20px", display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <button className="view-more" onClick={() => navigate(-1)}>← Quay lại chương</button>
              <button className="view-more" onClick={goToChapterStart}>Đọc từ đầu chương</button>
            </div>
          </div>

          <RightSidebar />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PageInChapter;