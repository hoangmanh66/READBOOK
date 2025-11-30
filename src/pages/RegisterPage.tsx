import React from "react";
import useRegister from "../hooks/useRegister";
import "../css/AuthStyles.css";

const RegisterPage: React.FC = () => {
  const {
    username,
    email,
    password,
    confirmPassword,
    setUsername,
    setEmail,
    setPassword,
    setConfirmPassword,
    error,
    successMessage,
    handleRegister,
    navigate,
  } = useRegister();

  return (
    <div className="auth-container">
      <h2 className="title">📚Thư Viện Online - Đăng Ký</h2>
      <div className="auth-form-wrapper">
        <h2>Đăng Ký</h2>
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Tên người dùng</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
              title="Email không hợp lệ"
            />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              title="Mật khẩu phải có ít nhất 6 ký tự"
            />
          </div>
          <div className="form-group">
            <label>Xác nhận mật khẩu</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          {successMessage && <div className="success-message">{successMessage}</div>}
          <button type="submit" className="submit-button">Đăng Ký</button>
        </form>

        <div className="action-buttons">
          <p>
            Đã có tài khoản?{" "}
            <button className="link-button" onClick={() => navigate("/login")}>
              Đăng nhập
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
