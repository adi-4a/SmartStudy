
"use client";

import { useTasks } from "../context/TaskContext";

export default function TaskList({ onEdit }) {
  const { tasks, deleteTask, toggleTask } = useTasks();

  const priorityColor = {
    High: "bg-red-100 text-red-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Low: "bg-green-100 text-green-700",
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-semibold mb-5">My Assignments</h2>

      {tasks.length === 0 ? (
        <p className="text-slate-500 text-center py-8">
          No assignments yet. Add your first task!
        </p>
      ) : (
        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="border rounded-lg p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex gap-3 items-start">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="mt-1 w-5 h-5 accent-indigo-600"
                />

                <div>
                  <h3
                    className={`font-semibold ${
                      task.completed
                        ? "line-through text-slate-400"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {task.subject} • Due: {task.deadline}
                  </p>

                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${priorityColor[task.priority]}`}
                  >
                    {task.priority} Priority
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(task)}
                  className="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-sm"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
