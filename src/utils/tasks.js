export const countTasks = (tasks) =>
  tasks.reduce(
    (acc, t) => {
      acc[t.status] += 1;
      return acc;
    },
    { new: 0, active: 0, completed: 0, failed: 0 }
  );

export const today = () => new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD, local time