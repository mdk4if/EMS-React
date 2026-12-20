import { useTasks } from "../../context/TaskProvider";
import { today } from "../../utils/tasks";

const cardColor = {
  new: "bg-purple-500",
  active: "bg-purple-500",
  completed: "bg-blue-500",
  failed: "bg-gray-700",
};

const TaskCard = ({ task, employeeId }) => {
  const { setStatus } = useTasks();
  const update = (status) => setStatus(employeeId, task.id, status);

  const isOpen = task.status === "new" || task.status === "active";
  const overdue = isOpen && task.date < today();

  return (
    <div
      className={`w-75 h-65 ${cardColor[task.status]} rounded-2xl shrink-0 p-5 flex flex-col justify-between text-white shadow-lg`}
    >
      <div>
        <div className="flex justify-between items-center">
          <h3 className="bg-red-600 px-3 py-1 rounded-full text-sm font-medium">
            {task.category}
          </h3>
          <h4 className={`text-sm ${overdue ? "font-bold text-red-200" : ""}`}>
            {task.date}
            {overdue && " (overdue)"}
          </h4>
        </div>

        <h2 className="mt-5 text-xl font-semibold">{task.title}</h2>
        <p className="text-sm mt-2 text-white/80 leading-relaxed line-clamp-3">
          {task.description}
        </p>
      </div>

      {task.status === "new" && (
        <button
          onClick={() => update("active")}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-colors py-2 rounded-lg text-sm font-semibold"
        >
          Accept Task
        </button>
      )}

      {task.status === "active" && (
        <div className="flex gap-3">
          <button
            onClick={() => update("completed")}
            className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Completed
          </button>
          <button
            onClick={() => update("failed")}
            className="flex-1 bg-red-600 hover:bg-red-700 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            Failed
          </button>
        </div>
      )}

      {task.status === "completed" && (
        <div className="w-full bg-green-600 py-2 rounded-lg text-sm font-semibold text-center">
          Completed
        </div>
      )}

      {task.status === "failed" && (
        <div className="w-full bg-red-600 py-2 rounded-lg text-sm font-semibold text-center">
          Failed
        </div>
      )}
    </div>
  );
};

export default TaskCard;