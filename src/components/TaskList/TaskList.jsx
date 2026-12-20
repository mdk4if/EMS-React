import { useAuth } from "../../context/AuthProvider";
import TaskCard from "./TaskCard";

const TaskList = () => {
  const { currentUser } = useAuth();

  if (currentUser.tasks.length === 0) {
    return <p className="mt-8 text-zinc-400">No tasks assigned yet.</p>;
  }

  return (
    <div className="w-full mt-8 flex items-center gap-5 overflow-x-auto flex-nowrap px-2 pb-3">
      {currentUser.tasks.map((task) => (
        <TaskCard key={task.id} task={task} employeeId={currentUser.id} />
      ))}
    </div>
  );
};

export default TaskList;