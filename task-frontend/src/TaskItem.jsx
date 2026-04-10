function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px",
      marginBottom: "8px",
      border: "1px solid #ddd",
      borderRadius: "6px"
    }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id, !task.completed)}
      />
      <span style={{
        flex: 1,
        textDecoration: task.completed ? "line-through" : "none",
        color: task.completed ? "#aaa" : "#000"
      }}>
        {task.title}
      </span>
      <small style={{ color: "#999" }}>{task.createdAt.slice(0, 10)}</small>
      <button
        onClick={() => onDelete(task.id)}
        style={{ color: "red", background: "none", border: "none", cursor: "pointer" }}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;