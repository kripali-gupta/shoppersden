import React, { createContext, useContext, useState, useEffect } from "react";
import { useDispatch } from "react-redux";



const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch()

  // ✅ Verify token (used on app load + can be reused)
  const verifyToken = async () => {
    const token = localStorage.getItem("authToken");
    console.log("token ", localStorage.getItem("authToken"))

    if (!token) {
      setIsAuthenticated(false);
      setLoading(false);
      return;
    }

    try {
      const res = await fetch(import.meta.env.VITE_API_URL + '/api/auth/verify', {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Invalid token");

      await res.json();

      setIsAuthenticated(true);

    } catch (err) {
      console.log("rrr remove ", err)
      localStorage.removeItem("authToken");
      setIsAuthenticated(false);

    } finally {
      setLoading(false);
    }
  };

  // ✅ Run only once on initial app load
  useEffect(() => {
    verifyToken();
  }, []);

  // ✅ Call this after successful login
  const login = (data) => {
    localStorage.setItem("authToken", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    console.log("hello token ", localStorage.getItem("authToken"))
    setIsAuthenticated(true);   // 🔥 THIS makes ProtectedRoute true immediately
  };

  // ✅ Call this on logout or token failure
  const logout = () => {
    console.log(" logout")
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    dispatch({ type: 'LOGOUT' })
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loading, login, logout, verifyToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);