import { createContext, useEffect, useState } from "react";
import axios from "../app/axiosConfig";

// Create context
const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  // User state
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication on mount
  useEffect(() => {
    let isMounted = true; 

    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const res = await axios.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (isMounted) setUser(res.data); 
      } catch (err) {
        console.error("Auth check failed:", err);
        localStorage.removeItem("token"); 
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    checkAuth();

   
    return () => {
      isMounted = false;
    };
  }, []);

 
  const login = (token, userData) => {
    localStorage.setItem("token", token);
    setUser(userData);
  };

 
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  
  return (
    <AuthContext.Provider value={{ user, setUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;