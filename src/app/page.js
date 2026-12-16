
"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import StatsCards from "../components/StatsCards";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import StudyPlanner from "../components/StudyPlanner";
import { TaskProvider } from "../context/TaskContext";

function Dashboard() {
  const [editTask, setEditTask] = useState(null);

  const handleEdit = (task) => {
    setEditTask(task);
    document.getElementById("task-form")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />

      <div
        id="dashboard"
        className="max-w-7xl mx-auto px-5 py-8"
      >
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-slate-800">
            Welcome to SmartStudy 👋
          </h1>

          <p className="text-slate-500 mt-2">
            Organize your assignments and make your study time productive.
          </p>
        </div>

        <StatsCards />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <div id="task-form">
            <TaskForm
              editTask={editTask}
              onCancel={() => setEditTask(null)}
            />
          </div>

          <div id="tasks">
            <TaskList onEdit={handleEdit} />
          </div>
        </div>

        <div className="mt-8">
          <StudyPlanner />
        </div>

        <footer className="text-center text-sm text-slate-400 py-8">
          © 2026 SmartStudy | AI-Powered Student Planner
        </footer>
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <TaskProvider>
      <Dashboard />
    </TaskProvider>
  );
}
