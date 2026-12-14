import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("lab12_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (email, password) => {
    if (
      email === "student@example.com" &&
      password === "123456"
    ) {
      const loggedInUser = {
        email,
        name: "Lab 12 Student",
        token: "mock-token-lab12",
      };

      localStorage.setItem("lab12_user", JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      return { success: true };
    }

    return {
      success: false,
      message: "Invalid email or password.",
    };
  };

  const logout = () => {
    localStorage.removeItem("lab12_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
