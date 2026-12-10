
"use client";

import { useTasks } from "../context/TaskContext";

export default function StatsCards() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  const stats = [
    { title: "Total Tasks", value: total, color: "text-indigo-600" },
    { title: "Completed", value: completed, color: "text-green-600" },
    { title: "Pending", value: pending, color: "text-orange-600" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 my-6">
      {stats.map((item) => (
        <div
          key={item.title}
          className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
        >
          <p className="text-slate-500 text-sm">{item.title}</p>
          <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
}
