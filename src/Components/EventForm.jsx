import { useState, useEffect } from "react";

export default function EventForm({ onSubmit, initialData }) {
  const [form, setForm] = useState({ title: "", date: "" });

  useEffect(() => {
    if (initialData) setForm(initialData);
  }, [initialData]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="space-y-3"
    >
      <input
        type="text"
        name="title"
        placeholder="Event Title"
        value={form.title}
        onChange={handleChange}
        className="w-full p-2 border rounded-lg"
      />
      <input
        type="date"
        name="date"
        value={form.date}
        onChange={handleChange}
        className="w-full p-2 border rounded-lg"
      />
      <button className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700">
        Save Event
      </button>
    </form>
  );
}
