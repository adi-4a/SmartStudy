"use client";

import { useState } from "react";

import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import StudyPlanner from "./components/StudyPlanner";

import {
  TaskProvider,
  useTasks,
} from "./context/TaskContext";

function Dashboard() {
  const [selectedTask, setSelectedTask] = useState(null);

  const { ready } = useTasks();

  const handleEdit = (task) => {
    setSelectedTask(task);

    setTimeout(() => {
      document.getElementById("task-form")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 100);
  };

  const handleFinish = () => {
    setSelectedTask(null);
  };

  if (!ready) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4 text-[#f0c36a] animate-pulse">
            ✦
          </div>

          <h2 className="text-xl font-serif tracking-widest text-[#f3e3c3]">
            ARRAKIS ALMANAC
          </h2>

          <p className="text-[#a8926f] mt-2 text-sm">
            Reading the sands...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">

      {/* Navigation */}
      <Navbar />

      <div
        id="dashboard"
        className="max-w-7xl mx-auto px-5 md:px-8 py-12"
      >

        {/* Welcome section */}
        <header className="mb-12">
          <p className="text-[#c39a5b] text-xs tracking-[4px] font-semibold mb-5">
            ✧ A DESERT ALMANAC FOR YOUR STUDIES ✧
          </p>

          <h1 className="text-4xl md:text-6xl font-serif font-bold leading-tight text-[#f3e3c3]">
            Walk the long path
            <br />
            to academic mastery.
          </h1>

          <p className="text-[#b39a72] mt-5 text-base md:text-lg">
            Water is discipline. Knowledge is the spice.
          </p>

          <div className="mt-7 w-32 h-px bg-gradient-to-r from-[#d9a441] to-transparent" />
        </header>

        {/* Statistics */}
        <section className="mb-10">
          <StatsCards />
        </section>

        {/* Assignment management */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-start">

          <div id="task-form" className="scroll-mt-28">
            <TaskForm
              selectedTask={selectedTask}
              onFinish={handleFinish}
            />
          </div>

          <div id="tasks" className="scroll-mt-28">
            <TaskList onEdit={handleEdit} />
          </div>

        </section>

        {/* AI Study Planner */}
        <section className="mt-12 scroll-mt-28">
          <div className="mb-6">
            <p className="text-xs tracking-[4px] text-[#c39a5b] mb-3">
              ✧ THE MENTAT'S COUNSEL
            </p>

            <h2 className="text-3xl md:text-4xl font-serif text-[#f3e3c3]">
              Chart Your Crossing
            </h2>

            <p className="text-[#b39a72] mt-2">
              Let the Mentat illuminate your path to the day of the great trial.
            </p>
          </div>

          <StudyPlanner />
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-[#4a3418] pt-8 pb-5 text-center">

          <p className="text-lg font-serif tracking-[4px] text-[#f0c36a]">
            ✦ ARRAKIS ALMANAC ✦
          </p>

          <p className="text-xs tracking-widest text-[#a8926f] mt-3">
            KEEPERS OF THE DESERT KNOWLEDGE
          </p>

          <p className="text-xs text-[#80694a] mt-5">
            © 2026 Arrakis Almanac. Built for those who cross the sands.
          </p>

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