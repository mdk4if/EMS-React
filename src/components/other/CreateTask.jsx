import { useState } from "react";
import { useTasks } from "../../context/TaskProvider";
import { today } from "../../utils/tasks";

const emptyForm = { title: "", description: "", date: "", assignTo: "", category: "" };

const inputClass =
  "w-full rounded border border-gray-400 bg-transparent px-3 py-2 text-white outline-none focus:border-green-500";

const CreateTask = () => {
  const { employees, addTask } = useTasks();
  const [form, setForm] = useState(emptyForm);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const submitHandler = (e) => {
    e.preventDefault();
    const { assignTo, ...task } = form;
    addTask(Number(assignTo), task);
    setForm(emptyForm);
  };

  return (
    <div className="mt-8 rounded-lg bg-[#1c1c1c] p-6">
      <form onSubmit={submitHandler} className="flex flex-wrap justify-between gap-8">
        <div className="w-full lg:w-[42%] flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-lg">Task Title</label>
            <input
              type="text"
              placeholder="Make a UI design"
              value={form.title}
              onChange={update("title")}
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-lg">Date</label>
            <input
              type="date"
              min={today()}
              value={form.date}
              onChange={update("date")}
              className={inputClass}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-lg">Assign To</label>
            <select
              value={form.assignTo}
              onChange={update("assignTo")}
              className={`${inputClass} bg-[#1c1c1c]`}
              required
            >
              <option value="" disabled>
                Select employee
              </option>
              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-lg">Category</label>
            <input
              type="text"
              placeholder="design, dev, etc"
              value={form.category}
              onChange={update("category")}
              className={inputClass}
              required
            />
          </div>
        </div>

        <div className="w-full lg:w-[42%] flex flex-col gap-4">
          <label className="text-lg">Description</label>
          <textarea
            rows="8"
            value={form.description}
            onChange={update("description")}
            className={`${inputClass} resize-none`}
            required
          />
          <button
            type="submit"
            className="w-full rounded bg-emerald-500 py-4 text-lg font-medium transition hover:bg-emerald-600"
          >
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;