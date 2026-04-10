import { useState } from "react";

function TaskForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) {
      setError("Title cannot be empty");
      return;
    }
    await onAdd(title.trim());
    setTitle("");
    setError("");
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        style={{ padding: "8px", width: "300px", marginRight: "8px" }}
      />
      <button onClick={handleSubmit} style={{ padding: "8px 16px" }}>
        Add Task
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default TaskForm;