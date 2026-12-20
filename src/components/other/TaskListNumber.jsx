import { useAuth } from "../../context/AuthProvider";
import { countTasks } from "../../utils/tasks";

const cards = [
  { key: "new", label: "New Task", color: "bg-blue-600" },
  { key: "completed", label: "Completed Task", color: "bg-red-600" },
  { key: "active", label: "Active Task", color: "bg-emerald-600" },
  { key: "failed", label: "Failed Task", color: "bg-amber-600" },
];

const TaskListNumber = () => {
  const { currentUser } = useAuth();
  const counts = countTasks(currentUser.tasks);

  return (
    <div className="flex w-full justify-between gap-5 mt-10">
      {cards.map(({ key, label, color }) => (
        <div key={key} className={`flex-1 ${color} py-6 px-9 rounded-2xl`}>
          <h2 className="text-2xl font-semibold">{counts[key]}</h2>
          <h3 className="text-xl font-medium">{label}</h3>
        </div>
      ))}
    </div>
  );
};

export default TaskListNumber;