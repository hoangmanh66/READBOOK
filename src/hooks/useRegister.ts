import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

const useRegister = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { register } = useUserContext();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Mật khẩu không khớp!");
      return;
    }
    if (password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự!");
      return;
    }

    const isRegisterSuccessful = register(username, email, password);
    if (isRegisterSuccessful) {
      setSuccessMessage("Đăng ký thành công! Bạn có thể đăng nhập ngay.");
      setError("");
      setTimeout(() => navigate("/login"), 2000);
    } else {
      setError("Tài khoản hoặc email đã tồn tại!");
      setSuccessMessage("");
    }
  };

  return {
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
  };
};

export default useRegister;
