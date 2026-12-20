import { createContext, useContext, useEffect, useReducer } from "react";
import { loadEmployees, saveEmployees } from "../utils/LocalStorage";

const TaskContext = createContext(null);

const reducer = (employees, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return employees.map((emp) =>
        emp.id === action.employeeId
          ? { ...emp, tasks: [...emp.tasks, action.task] }
          : emp
      );
    case "SET_STATUS":
      return employees.map((emp) =>
        emp.id === action.employeeId
          ? {
              ...emp,
              tasks: emp.tasks.map((t) =>
                t.id === action.taskId ? { ...t, status: action.status } : t
              ),
            }
          : emp
      );
    default:
      return employees;
  }
};

export const TaskProvider = ({ children }) => {
  const [employees, dispatch] = useReducer(reducer, null, loadEmployees);

  useEffect(() => {
    saveEmployees(employees);
  }, [employees]);

  const addTask = (employeeId, task) =>
    dispatch({
      type: "ADD_TASK",
      employeeId,
      task: { ...task, id: crypto.randomUUID(), status: "new" },
    });

  const setStatus = (employeeId, taskId, status) =>
    dispatch({ type: "SET_STATUS", employeeId, taskId, status });

  return (
    <TaskContext.Provider value={{ employees, addTask, setStatus }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);