"use client";

import { useEffect, useState } from "react";
import { useTasks } from "../context/TaskContext";

export default function TaskForm({ selectedTask, onFinish }) {
  const { addTask, editTask } = useTasks();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");

  useEffect(() => {
    if (selectedTask) {
      setTitle(selectedTask.title || "");
      setSubject(selectedTask.subject || "");
      setDeadline(selectedTask.deadline || "");
      setPriority(selectedTask.priority || "Medium");
    } else {
      resetForm();
    }
  }, [selectedTask]);

  function resetForm() {
    setTitle("");
    setSubject("");
    setDeadline("");
    setPriority("Medium");
  }

  function handleSubmit(e) {
    e.preventDefault();

    const taskData = {
      title: title.trim(),
      subject: subject.trim(),
      deadline,
      priority,
      completed: selectedTask?.completed || false,
    };

    if (selectedTask) {
      editTask(selectedTask.id, taskData);
    } else {
      addTask(taskData);
    }

    resetForm();

    if (onFinish) {
      onFinish();
    }
  }

  const fieldClass =
    "w-full bg-[#120d08] text-[#f3e3c3] placeholder-[#7a6647] border border-[#4a3418] rounded-xl p-3 focus:outline-none focus:border-[#d9a441] focus:shadow-[0_0_12px_#d9a44133] transition-all";

  return (
    <div className="bg-[#1a120a] rounded-2xl border border-[#4a3418] p-6 shadow-[0_0_24px_#d9a44112]">
      <h2 className="text-2xl font-bold font-serif tracking-wide text-[#f0c36a] mb-5">
        {selectedTask ? "◈ Reshape the Mission" : "◈ Chart a New Mission"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Assignment title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={fieldClass}
          required
        />

        <input
          type="text"
          placeholder="Subject (e.g. MATH)"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className={fieldClass}
          required
        />

        <div>
          <label
            htmlFor="assignment-deadline"
            className="block text-sm font-semibold mb-2 tracking-wide text-[#e0c48a]"
          >
            Day of Reckoning (deadline)
          </label>
          <input
            id="assignment-deadline"
            type="date"
            value={deadline}
            min={new Date().toLocaleDateString("en-CA")}
            onChange={(e) => setDeadline(e.target.value)}
            className={`${fieldClass} [color-scheme:dark]`}
            required
          />
        </div>

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className={fieldClass}
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <button
          type="submit"
          className="w-full bg-gradient-to-r from-[#c9581f] to-[#d9a441] hover:from-[#e8742f] hover:to-[#f0c36a] text-[#1a0f05] rounded-xl p-4 font-semibold tracking-[2px] transition-all"
        >
          {selectedTask ? "UPDATE THE LEDGER" : "ADD TO THE LEDGER"}
        </button>

        {selectedTask && (
          <button
            type="button"
            onClick={() => {
              resetForm();
              if (onFinish) onFinish();
            }}
            className="w-full border border-[#4a3418] text-[#b39a72] hover:text-[#f3d9a0] hover:bg-[#1c140b] rounded-xl p-3 tracking-[2px] text-sm transition-all"
          >
            WITHDRAW
          </button>
        )}
      </form>
    </div>
  );
}