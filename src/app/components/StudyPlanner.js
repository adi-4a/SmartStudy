"use client";

import { useState } from "react";

export default function StudyPlanner() {
  const [subjects, setSubjects] = useState("");
  const [topics, setTopics] = useState("");
  const [hours, setHours] = useState("3");
  const [examDate, setExamDate] = useState("");
  const [plan, setPlan] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const generatePlan = async (e) => {
    e.preventDefault();

    if (!subjects.trim() || !topics.trim() || !examDate) {
      setError("The Mentat needs every detail before he can chart your path.");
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
          topics,
          hours,
          examDate,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "The Mentat could not be reached.");
      }

      setPlan(data.plan);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "w-full bg-[#120d08] text-[#f3e3c3] placeholder-[#7a6647] border border-[#4a3418] rounded-xl p-3 focus:outline-none focus:border-[#d9a441] focus:shadow-[0_0_12px_#d9a44133] transition-all";

  return (
    <section
      id="ai-planner"
      className="bg-[#1a120a] rounded-2xl border border-[#4a3418] p-6 shadow-[0_0_24px_#d9a44112]"
    >
      <h2 className="text-2xl font-bold font-serif tracking-wide text-[#f0c36a]">
        ◈ The Mentat's Oracle
      </h2>

      <p className="text-[#b39a72] mt-2 mb-6">
        Let the Mentat chart your crossing to the day of the great trial.
      </p>

      <form onSubmit={generatePlan} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold mb-2 tracking-wide text-[#e0c48a]">
            Fields of Study
          </label>

          <input
            value={subjects}
            onChange={(e) => setSubjects(e.target.value)}
            placeholder="Example: DSA, Mathematics, Physics"
            className={fieldClass}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 tracking-wide text-[#e0c48a]">
            Dunes to Cross (topics)
          </label>

          <textarea
            value={topics}
            onChange={(e) => setTopics(e.target.value)}
            placeholder="Example: Arrays, Trees, Graphs, BFS, DFS"
            rows={4}
            className={fieldClass}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-2 tracking-wide text-[#e0c48a]">
              Spice per Day (study hours)
            </label>

            <select
              value={hours}
              onChange={(e) => setHours(e.target.value)}
              className={fieldClass}
            >
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? "hour" : "hours"}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 tracking-wide text-[#e0c48a]">
              Day of the Great Trial (exam date)
            </label>

            <input
              type="date"
              min={new Date().toLocaleDateString("en-CA")}
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className={`${fieldClass} [color-scheme:dark]`}
            />
          </div>
        </div>

        {error && (
          <p className="bg-[#2a120a] border border-[#8a3a1a] text-[#f0a070] p-3 rounded-xl text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#c9581f] to-[#d9a441] hover:from-[#e8742f] hover:to-[#f0c36a] disabled:opacity-50 text-[#1a0f05] rounded-xl p-4 font-semibold tracking-[2px] transition-all"
        >
          {loading ? "The Mentat is calculating..." : "CONSULT THE MENTAT"}
        </button>
      </form>

      {plan && (
        <div className="mt-7 bg-[#120d08] border border-[#4a3418] rounded-xl p-5">
          <h3 className="font-bold font-serif tracking-wide text-[#f0c36a] text-lg mb-3">
            Your Path Across the Sands
          </h3>

          <div className="whitespace-pre-wrap text-[#e6d4ae] text-sm leading-7">
            {plan}
          </div>
        </div>
      )}
    </section>
  );
}