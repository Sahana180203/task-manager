import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";
import TaskForm from "./TaskForm";
import TaskItem from "./TaskItem";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await getTasks();
      setTasks(res.data);
    } catch (_err) {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (title) => {
    try {
      const res = await createTask(title);
      setTasks([...tasks, res.data]);
    } catch (_err) {
      setError("Failed to add task.");
    }
  };

  const handleToggle = async (id, completed) => {
    try {
      const res = await updateTask(id, completed);
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (_err) {
      setError("Failed to update task.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (_err) {
      setError("Failed to delete task.");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>
      <TaskForm onAdd={handleAdd} />
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading tasks...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks yet. Add one above!</p>
      ) : (
        tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
}

export default App;
