
"use client";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-indigo-600">
          SmartStudy
        </h1>

        <div className="flex gap-6 text-sm font-medium text-slate-600">
          <a href="#dashboard" className="hover:text-indigo-600">
            Dashboard
          </a>

          <a href="#tasks" className="hover:text-indigo-600">
            My Tasks
          </a>

          <a href="#ai-planner" className="hover:text-indigo-600">
            AI Planner
          </a>
        </div>
      </div>
    </nav>
  );
}
