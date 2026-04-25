import { useEffect, useState } from "react";

const STORAGE_KEY = "ifm_admin_session";

export function useAdminAuth() {
  const [isAuthed, setIsAuthed] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return window.localStorage.getItem(STORAGE_KEY) === "1";
  });

  useEffect(() => {
    const sync = () => setIsAuthed(window.localStorage.getItem(STORAGE_KEY) === "1");
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const login = (email: string, password: string) => {
    if (email === "admin@islamicfinance.com" && password === "password123") {
      window.localStorage.setItem(STORAGE_KEY, "1");
      setIsAuthed(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setIsAuthed(false);
  };

  return { isAuthed, login, logout };
}
