import React from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate
import { useUserContext } from '../context/UserContext';
import '../css/HomePage.css';

const Header: React.FC = () => {
  const { currentUser, logout } = useUserContext();
  const navigate = useNavigate();  // Khởi tạo navigate để chuyển hướng

  // Hàm để đăng xuất và chuyển hướng về trang đăng nhập
  const handleLogout = () => {
    logout();  // Gọi hàm logout từ context
    navigate('/login');  // Chuyển hướng về trang đăng nhập
  };

  return (
    <header className="header">
      <h1 className="title">📚 Thư Viện Online</h1>
      <div className="nav-wrapper">
        <div className="nav-section">
          <a href="/" className="nav-link">Trang chủ</a>
          <a href="/categories" className="nav-link">Thể loại sách</a>
          <a href="/history" className="nav-link">Lịch sử đọc</a>
        </div>
        <div className="nav-section">
          {currentUser ? (
            <>
              <a href="/profile" className="nav-link">Hồ sơ</a>
              <a href="/logout" className="nav-link" onClick={handleLogout}>Đăng xuất</a>
            </>
          ) : (
            <>
              <a href="/login" className="nav-link">Đăng nhập</a>
              <a href="/register" className="nav-link">Đăng ký</a>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
