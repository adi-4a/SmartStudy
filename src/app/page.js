
"use client";

import { useState } from "react";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import StudyPlanner from "./components/StudyPlanner";
import { TaskProvider } from "./context/TaskContext";

function StudyDashboard() {
  const [selectedTask, setSelectedTask] = useState(null);

  const editSelectedTask = (task) => {
    setSelectedTask(task);

    const formSection = document.querySelector("#task-form");

    if (formSection) {
      formSection.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const cancelEditing = () => {
    setSelectedTask(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* Dashboard Heading */}
        <section className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-800">
            Your SmartStudy Dashboard 📚
          </h1>

          <p className="text-slate-600 mt-3">
            Plan your learning, manage daily tasks, and stay on track
            with your academic goals.
          </p>
        </section>

        {/* Task Statistics */}
        <section>
          <StatsCards />
        </section>

        {/* Task Management */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10">

          <div
            id="task-form"
            className="rounded-xl"
          >
            <TaskForm
              editTask={selectedTask}
              onCancel={cancelEditing}
            />
          </div>

          <div
            id="tasks"
            className="rounded-xl"
          >
            <TaskList onEdit={editSelectedTask} />
          </div>

        </section>

        {/* Study Planning Section */}
        <section className="mt-10">
          <StudyPlanner />
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-slate-200 py-6 text-center">
          <p className="text-sm text-slate-500">
            © 2026 SmartStudy. Learn Better, Plan Smarter, Achieve More.
          </p>
        </footer>

      </main>
    </div>
  );
}

export default function Home() {
  return (
    <TaskProvider>
      <StudyDashboard />
    </TaskProvider>
  );
}
