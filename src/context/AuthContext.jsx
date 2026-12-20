
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("veloraCurrentUser");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  function signup(name, email, password) {
    const users = JSON.parse(localStorage.getItem("veloraUsers") || "[]");

    const alreadyExists = users.some(
      (account) => account.email.toLowerCase() === email.toLowerCase()
    );

    if (alreadyExists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem("veloraUsers", JSON.stringify(users));

    const loggedInUser = { name, email };
    localStorage.setItem("veloraCurrentUser", JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    return { success: true };
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem("veloraUsers") || "[]");

    const account = users.find(
      (item) =>
        item.email.toLowerCase() === email.toLowerCase() &&
        item.password === password
    );

    if (!account) {
      return { success: false, message: "Incorrect email or password." };
    }

    const loggedInUser = { name: account.name, email: account.email };
    localStorage.setItem("veloraCurrentUser", JSON.stringify(loggedInUser));
    setUser(loggedInUser);

    return { success: true };
  }

  function logout() {
    localStorage.removeItem("veloraCurrentUser");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
