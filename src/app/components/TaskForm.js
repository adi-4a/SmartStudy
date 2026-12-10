
"use client";

import { useEffect, useState } from "react";
import { useTasks } from "../context/TaskContext";

const initialForm = {
  title: "",
  subject: "",
  deadline: "",
  priority: "Medium",
};

export default function TaskForm({ editTask, onCancel }) {
  const { addTask, updateTask } = useTasks();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editTask) {
      setForm({
        title: editTask.title,
        subject: editTask.subject,
        deadline: editTask.deadline,
        priority: editTask.priority,
      });
    } else {
      setForm(initialForm);
    }
  }, [editTask]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.subject.trim() || !form.deadline) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.deadline < new Date().toLocaleDateString("en-CA")) {
      setError("Please select a future date.");
      return;
    }

    if (editTask) {
      updateTask(editTask.id, form);
      onCancel();
    } else {
      addTask(form);
      setForm(initialForm);
    }

    setError("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 space-y-4"
    >
      <h2 className="text-xl font-semibold text-slate-800">
        {editTask ? "Edit Assignment" : "Add New Assignment"}
      </h2>

      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Assignment title"
        className="w-full border rounded-lg p-3"
      />

      <input
        name="subject"
        value={form.subject}
        onChange={handleChange}
        placeholder="Subject name"
        className="w-full border rounded-lg p-3"
      />

      <div>
        <label className="block text-sm mb-1 text-slate-600">
          Deadline
        </label>
        <input
          type="date"
          name="deadline"
          value={form.deadline}
          min={new Date().toLocaleDateString("en-CA")}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />
      </div>

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 bg-white"
      >
        <option value="Low">Low Priority</option>
        <option value="Medium">Medium Priority</option>
        <option value="High">High Priority</option>
      </select>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-indigo-600 text-white px-5 py-3 rounded-lg hover:bg-indigo-700"
        >
          {editTask ? "Update Task" : "Add Task"}
        </button>

        {editTask && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-200 px-5 py-3 rounded-lg"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
