import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { UserProvider } from './context/UserContext';
import 'bootstrap/dist/css/bootstrap.min.css';
import ReadingHistoryPage from "./pages/ReadingHistoryPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import HomePage from "./pages/HomePage";
import BookDetailPage from "./pages/BookDetailPage";
import ChapterPage from "./pages/ChapterPage";
import PageInChapter from "./pages/PageInChapter";

const App: React.FC = () => {
  return (
    <UserProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/book-detail" element={<BookDetailPage />} />
          <Route path="/history" element={<ReadingHistoryPage />} />
          <Route path="/book-detail/:bookSlug/chapter/:chapterIndex" element={<ChapterPage />} />
          <Route path="/book-detail/:bookSlug/chapter/:chapterIndex/page/:pageIndex" element={<PageInChapter />} />
        </Routes>
      </Router>
    </UserProvider>
  );
};

export default App;
