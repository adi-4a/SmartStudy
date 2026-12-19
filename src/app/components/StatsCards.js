"use client";

import { useTasks } from "../context/TaskContext";

export default function StatsCards() {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percentage = total ? Math.round((completed / total) * 100) : 0;

  const cards = [
    { label: "Assignments Charted", value: total, icon: "◈", color: "text-[#f0c36a]" },
    { label: "Dunes Conquered", value: completed, icon: "✧", color: "text-[#6fb7d6]" },
    { label: "Dunes Ahead", value: pending, icon: "⌛", color: "text-[#e8742f]" },
  ];

  return (
    <section className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="bg-[#1a120a] rounded-2xl border border-[#4a3418] p-5 shadow-[0_0_18px_#d9a44112]"
          >
            <div className="flex justify-between">
              <p className="text-sm tracking-wide text-[#b39a72]">{card.label}</p>
              <span className="text-[#d9a441]">{card.icon}</span>
            </div>
            <h2 className={`text-3xl font-bold font-serif mt-4 ${card.color}`}>
              {card.value}
            </h2>
          </div>
        ))}
      </div>

      <div className="bg-[#1a120a] rounded-2xl border border-[#4a3418] p-5">
        <div className="flex justify-between mb-3">
          <span className="font-semibold font-serif tracking-wide text-[#f3e3c3]">
            Journey Across the Sands
          </span>
          <span className="font-bold text-[#f0c36a]">{percentage}%</span>
        </div>

        <div className="h-3 bg-[#2a1d0f] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#e8742f] to-[#f0c36a] rounded-full transition-all"
            style={{ width: `${percentage}%` }}
          />
        </div>

        <p className="text-xs text-[#a8926f] mt-2">
          {completed} of {total} assignments conquered.
        </p>
      </div>
    </section>
  );
}