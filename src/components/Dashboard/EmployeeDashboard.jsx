import Header from "../other/Header";
import TaskListNumber from "../other/TaskListNumber";
import TaskList from "../TaskList/TaskList";

const EmployeeDashboard = () => (
  <div className="min-h-screen bg-[#1c1c1c] p-10 text-white">
    <Header />
    <TaskListNumber />
    <TaskList />
  </div>
);

export default EmployeeDashboard;