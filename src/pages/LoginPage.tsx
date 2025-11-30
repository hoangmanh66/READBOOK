import React from "react";
import useLogin from "../hooks/useLogin";
import "../css/AuthStyles.css";

const LoginPage: React.FC = () => {
  const {
    username,
    setUsername,
    password,
    setPassword,
    error,
    successMessage,
    handleSignIn,
    navigate,
  } = useLogin();

  return (
    <div className="auth-container">
      <h1 className="title">📚Thư Viện Online</h1>
      <div className="auth-form-wrapper">
        <h2>Đăng nhập</h2>
        <form onSubmit={handleSignIn}>
          <div className="form-group">
            <label>Tên đăng nhập</label>
            <input
              type="text"
              placeholder="Nhập tên đăng nhập"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Mật khẩu</label>
            <input
              type="password"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}
          {successMessage && <div className="success-message">{successMessage}</div>}

          <button type="submit" className="submit-button">Đăng nhập</button>
        </form>

        <div className="action-buttons">
          <p>
            Bạn chưa có tài khoản?{" "}
            <button className="link-button" onClick={() => navigate("/register")}>
              Đăng ký
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
