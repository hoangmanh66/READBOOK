import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

export function useHomePage() {
  const location = useLocation();
  const queryParam = new URLSearchParams(location.search).get("q") || "";

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [bookSections, setBookSections] = useState<any[]>([]);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [comments, setComments] = useState<string[]>([]);
  const [newComment, setNewComment] = useState<string>("");

  // Load dữ liệu sách
  useEffect(() => {
    fetch("/DataFake/listbook.json")
      .then((res) => res.json())
      .then((data) => setBookSections(data))
      .catch((err) => console.error("Lỗi tải dữ liệu sách:", err));
  }, []);

  // Tự động tìm kiếm khi có queryParam (ví dụ khi redirect từ sidebar)
  useEffect(() => {
    if (queryParam.trim() !== "") {
      handleSearch(queryParam);
    }
  }, [queryParam, bookSections]);

  // Hàm xử lý tìm kiếm
  const handleSearch = (optionalQuery?: string) => {
    const q = optionalQuery || searchQuery;
    const lower = q.toLowerCase();

    const results = bookSections.flatMap((section) =>
      section.books.filter((book: any) =>
        book.name.toLowerCase().includes(lower)
      )
    );

    setSearchResults(results);
  };

  // Bình luận
  const handleAddComment = () => {
    if (newComment.trim() !== "") {
      setComments((prev) => [...prev, newComment]);
      setNewComment("");
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    handleSearch,
    searchResults,
    bookSections,
    comments,
    newComment,
    setNewComment,
    handleAddComment
  };
}
