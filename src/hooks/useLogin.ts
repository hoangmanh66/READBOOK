import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

const useLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { login } = useUserContext();
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const isLoginSuccessful = login(username, password);
    if (isLoginSuccessful) {
      setSuccessMessage("Đăng nhập thành công! Chào mừng bạn.");
      setError("");
      setTimeout(() => navigate("/"), 2000);
    } else {
      setError("Tên đăng nhập hoặc mật khẩu sai!");
      setSuccessMessage("");
    }
  };

  return {
    username,
    setUsername,
    password,
    setPassword,
    error,
    successMessage,
    handleSignIn,
    navigate,
  };
};

export default useLogin;
