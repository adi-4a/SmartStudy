
"use client";

import { useState } from "react";

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState("");
  const [hours, setHours] = useState("3");
  const [examDate, setExamDate] = useState("");
  const [topics, setTopics] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generatePlan = async (e) => {
    e.preventDefault();

    if (!subjects.trim() || !topics.trim() || !examDate) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");
    setPlan("");

    try {
      const response = await fetch("/api/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subjects,
          hours,
          examDate,
          topics,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to generate study plan.");
      }

      setPlan(data.plan);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="ai-planner"
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200"
    >
      <div className="mb-5">
        <h2 className="text-xl font-bold text-indigo-700">
          ✨ AI Study Planner
        </h2>

        <p className="text-slate-500 text-sm mt-1">
          Let Gemini create a personalized study timetable for you.
        </p>
      </div>

      <form onSubmit={generatePlan} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Subjects
          </label>

          <input
            value={subjects}
            onChange={(e) => setSubjects(e.target.value)}
            placeholder="Example: DSA, OS, Mathematics"
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Topics to complete
          </label>

          <textarea
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder="Example: BFS, DFS, CPU scheduling, matrices..."
            rows={3}
            className="w-full border rounded-lg p-3"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">
              Study hours per day
            </label>

            <select
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className="w-full border rounded-lg p-3 bg-white"
            >
              <option value="1">1 hour</option>
              <option value="2">2 hours</option>
              <option value="3">3 hours</option>
              <option value="4">4 hours</option>
              <option value="5">5 hours</option>
              <option value="6">6 hours</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Exam date
            </label>

            <input
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="w-full border rounded-lg p-3"
            />
          </div>
        </div>

        {error && (
          <p className="text-red-600 text-sm">{error}</p>
        )}

        <button
          disabled={loading}
          className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Generating your plan..." : "Generate AI Study Plan"}
        </button>
      </form>

      {plan && (
        <div className="mt-6 p-5 bg-indigo-50 border border-indigo-100 rounded-xl">
          <h3 className="font-bold text-indigo-800 mb-3">
            Your Personalized Study Plan
          </h3>

          <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
            {plan}
          </div>
        </div>
      )}
    </section>
  );
}
