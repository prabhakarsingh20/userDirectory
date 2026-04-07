import { useState } from "react";

export default function AddUserForm({ addUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "",
    status: "",
    language: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.role) {
      alert("Please fill required fields");
      return;
    }

    addUser(form);

    setForm({
      name: "",
      email: "",
      role: "",
      status: "",
      language: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />

      <input
        placeholder="Role"
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
      />

      <input
        placeholder="Status"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      />

      <input
        placeholder="Language"
        value={form.language}
        onChange={(e) => setForm({ ...form, language: e.target.value })}
      />

      <button type="submit">Add User</button>
    </form>
  );
}
