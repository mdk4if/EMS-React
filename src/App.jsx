import Login from "./components/Auth/Login";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import { useAuth } from "./context/AuthProvider";

const App = () => {
  const { currentUser } = useAuth();

  if (!currentUser) return <Login />;
  if (currentUser.role === "admin") return <AdminDashboard />;
  return <EmployeeDashboard />;
};

export default App;