import AllTask from "../other/AllTask";
import CreateTask from "../other/CreateTask";
import Header from "../other/Header";

const AdminDashboard = () => (
  <div className="min-h-screen w-full bg-[#111] p-8 text-white">
    <Header />
    <CreateTask />
    <AllTask />
  </div>
);

export default AdminDashboard;