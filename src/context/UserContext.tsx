import React, { createContext, useState, ReactNode, useContext, useEffect } from "react";
import users from "../Datafake/user.json";

interface User {
  id: number;
  username: string;
  email: string;
  password: string;
  role: string;
}

interface UserContextType {
  currentUser: User | null;
  login: (username: string, password: string) => boolean;
  register: (username: string, email: string, password: string) => boolean;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  // Kiểm tra xem đã có người dùng trong localStorage chưa khi app load
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));  // Nếu có, set user đó vào state
    }
  }, []);

  const login = (username: string, password: string) => {
    const user = users.find((u) => u.username === username && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem("currentUser", JSON.stringify(user));  // Lưu thông tin người dùng vào localStorage
      return true;
    }
    return false;
  };

  const register = (username: string, email: string, password: string) => {
    const userExists = users.some((u) => u.username === username || u.email === email);
    if (userExists) {
      return false;
    }
    const newUser: User = {
      id: users.length + 1,
      username,
      email,
      password,
      role: "user",
    };
    users.push(newUser);
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");  // Xóa người dùng khỏi localStorage khi đăng xuất
  };

  return (
    <UserContext.Provider value={{ currentUser, login, register, logout }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUserContext must be used within a UserProvider");
  }
  return context;
};
