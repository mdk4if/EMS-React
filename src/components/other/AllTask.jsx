import { useTasks } from "../../context/TaskProvider";
import { countTasks } from "../../utils/tasks";

const AllTask = () => {
  const { employees } = useTasks();

  return (
    <div className="bg-[#1c1c1c] p-5 mt-5 rounded">
      <div className="bg-red-500 py-2 px-4 flex justify-between rounded mb-2">
        <h2 className="text-lg w-1/5">Employee Name</h2>
        <h3 className="text-lg w-1/5">New</h3>
        <h3 className="text-lg w-1/5">Active</h3>
        <h3 className="text-lg w-1/5">Completed</h3>
        <h3 className="text-lg w-1/5">Failed</h3>
      </div>

      {employees.map((emp) => {
        const c = countTasks(emp.tasks);
        return (
          <div
            key={emp.id}
            className="py-2 px-4 flex justify-between rounded mb-2 border-2 border-white/20"
          >
            <h2 className="text-lg w-1/5 font-semibold">{emp.name}</h2>
            <h3 className="text-lg w-1/5 text-blue-500 font-semibold">{c.new}</h3>
            <h3 className="text-lg w-1/5 text-yellow-500 font-semibold">{c.active}</h3>
            <h3 className="text-lg w-1/5 text-green-500 font-semibold">{c.completed}</h3>
            <h3 className="text-lg w-1/5 text-red-500 font-semibold">{c.failed}</h3>
          </div>
        );
      })}
    </div>
  );
};

export default AllTask;