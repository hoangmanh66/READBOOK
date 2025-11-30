// ✅ LeftSidebar.tsx (gợi ý, không tự động chuyển trang khi click, gọi hàm tìm kiếm nội bộ hoặc điều hướng thủ công nếu cần)
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../css/HomePage.css";

interface Book {
  name: string;
}

interface LeftSidebarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchClick: () => void;
  bookSections?: { books: Book[] }[];
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({
  searchQuery,
  onSearchChange,
  onSearchClick,
  bookSections = []
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!searchQuery.trim()) {
      setSuggestions([]);
      return;
    }

    const allBookNames = bookSections.flatMap(section => section.books.map(book => book.name));
    const filtered = allBookNames.filter(name =>
      name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    setSuggestions(filtered.slice(0, 5));
  }, [searchQuery, bookSections]);

  const handleSuggestionClick = (name: string) => {
    onSearchChange(name); // chỉ cập nhật input
  };

  const handleSearchClick = () => {
    if (location.pathname !== "/") {
      navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      onSearchClick();
    }
  };

  return (
    <div className="left-sidebar">
      <div className="search-bar">
        <input
          type="text"
          className="search-input"
          placeholder="Tìm kiếm sách..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <button className="search-btn" onClick={handleSearchClick}>🔍</button>

        {suggestions.length > 0 && (
          <ul className="suggestion-list">
            {suggestions.map((s, idx) => (
              <li key={idx} className="suggestion-item" onClick={() => handleSuggestionClick(s)}>
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>

      <h3>Thể loại sách</h3>
      <ul>
        <li><a href="/fiction">Tiểu thuyết</a></li>
        <li><a href="/science">Khoa học</a></li>
        <li><a href="/history">Lịch sử</a></li>
        <li><a href="/literature">Văn học</a></li>
        <li><a href="/self-help">Phát triển bản thân</a></li>
      </ul>

      <h3>Chức năng</h3>
      <ul>
        <li><a href="/new-arrivals">Sách mới</a></li>
        <li><a href="/popular">Sách phổ biến</a></li>
        <li><a href="/best-sellers">Bán chạy</a></li>
      </ul>
    </div>
  );
};

export default LeftSidebar;
