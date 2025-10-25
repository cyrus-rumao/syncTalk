import { createContext, useContext, useEffect, useState } from "react";
import { checkAuth } from "./axiosInstance";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const verify = async () => {
      try {
        const response = await checkAuth(); // this hits /auth/profile
        console.log("✅ Authenticated user:", response);
        setUser(response || null);
      } catch (error) {
        console.error("❌ Auth check failed:", error);
        setUser(null);
      } finally {
        setAuthChecked(true);
      }
    };

    verify();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, authChecked }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
 