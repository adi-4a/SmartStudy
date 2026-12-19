"use client";

import { useMemo, useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskList({ onEdit }) {
  const { tasks, deleteTask, toggleTask, clearCompleted } = useTasks();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.subject.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" ||
        (filter === "Completed" && task.completed) ||
        (filter === "Pending" && !task.completed);

      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const colors = {
    High: "bg-[#3a1509] text-[#f08a5a] border border-[#8a3a1a]",
    Medium: "bg-[#33260c] text-[#f0c36a] border border-[#8a6a22]",
    Low: "bg-[#0f2a33] text-[#6fb7d6] border border-[#2a5a6e]",
  };

  const filters = [
    { value: "All", label: "All" },
    { value: "Pending", label: "Ahead" },
    { value: "Completed", label: "Conquered" },
  ];

  return (
    <section className="bg-[#1a120a] rounded-2xl border border-[#4a3418] p-6 shadow-[0_0_24px_#d9a44112]">
      <div className="flex justify-between items-center gap-3 mb-5">
        <h2 className="text-2xl font-bold font-serif tracking-wide text-[#f0c36a]">
          ✧ Your Spice Ledger
        </h2>

        {tasks.some((t) => t.completed) && (
          <button
            onClick={clearCompleted}
            className="text-sm text-[#e8742f] hover:text-[#f0a070] transition-colors"
          >
            Clear conquered
          </button>
        )}
      </div>

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search the ledger..."
        className="w-full bg-[#120d08] text-[#f3e3c3] placeholder-[#7a6647] border border-[#4a3418] rounded-xl p-3 mb-4 focus:outline-none focus:border-[#d9a441] focus:shadow-[0_0_12px_#d9a44133] transition-all"
      />

      <div className="flex gap-2 mb-5 flex-wrap">
        {filters.map((item) => (
          <button
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`px-4 py-2 rounded-lg text-sm tracking-wide transition-all ${
              filter === item.value
                ? "bg-[#2e1f0e] text-[#f0c36a] border border-[#8a5f2a]"
                : "bg-[#120d08] text-[#a8926f] border border-transparent hover:text-[#f3d9a0] hover:bg-[#1c140b]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <div className="text-center py-10 text-[#a8926f]">
          <p className="text-3xl mb-3">🏜️</p>
          {tasks.length === 0
            ? "The sands are empty. Chart your first assignment!"
            : "No matching assignments in the ledger."}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="bg-[#120d08] border border-[#3a2914] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex gap-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 mt-1 accent-[#d9a441]"
                />

                <div>
                  <h3
                    className={`font-semibold ${
                      task.completed
                        ? "line-through text-[#6e5a3e]"
                        : "text-[#f3e3c3]"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <p className="text-sm text-[#a8926f] mt-1">
                    {task.subject} · Due {task.deadline}
                  </p>

                  <span
                    className={`inline-block mt-2 px-3 py-1 rounded-full text-xs ${
                      colors[task.priority] || ""
                    }`}
                  >
                    {task.priority} Priority
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(task)}
                  className="px-3 py-2 rounded-lg bg-[#2e1f0e] text-[#f0c36a] border border-[#5a4020] hover:bg-[#3a2812] text-sm transition-all"
                >
                  Edit
                </button>

                <button
                  onClick={() => {
                    if (window.confirm("Strike this assignment from the ledger?")) {
                      deleteTask(task.id);
                    }
                  }}
                  className="px-3 py-2 rounded-lg bg-[#2a120a] text-[#f08a5a] border border-[#6a2e14] hover:bg-[#3a1509] text-sm transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}