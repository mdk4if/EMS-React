import { createContext, useContext, useMemo, useState } from "react";
import { useTasks } from "./TaskProvider";
import {
  admins,
  clearSession,
  loadSession,
  saveSession,
} from "../utils/LocalStorage";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const { employees } = useTasks();
  const [session, setSession] = useState(loadSession); // { id, role } only

  // Always looked up live, so task updates show up immediately
  const currentUser = useMemo(() => {
    if (!session) return null;

    if (session.role === "admin") {
      const admin = admins.find((a) => a.id === session.id);
      return admin ? { role: "admin", id: admin.id, name: admin.name } : null;
    }

    const emp = employees.find((e) => e.id === session.id);
    return emp
      ? { role: "employee", id: emp.id, name: emp.name, email: emp.email, tasks: emp.tasks }
      : null;
  }, [session, employees]);

  const startSession = (next) => {
    saveSession(next);
    setSession(next);
  };

  const login = (email, password) => {
    const e = email.toLowerCase();

    const admin = admins.find((a) => a.email === e && a.password === password);
    if (admin) {
      startSession({ id: admin.id, role: "admin" });
      return { ok: true };
    }

    const emp = employees.find((x) => x.email === e && x.password === password);
    if (emp) {
      startSession({ id: emp.id, role: "employee" });
      return { ok: true };
    }

    return { ok: false, error: "Invalid email or password" };
  };

  const logout = () => {
    clearSession();
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);