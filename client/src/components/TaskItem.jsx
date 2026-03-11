const formatDate = (dateString) => {
  if (!dateString) return "Not set";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Invalid date";
  return date.toLocaleDateString();
};

const TaskItem = ({ task, onEdit, onDelete, onToggleStatus, loading }) => {
  const isCompleted = task.status === "Completed";

  return (
    <article className="task-card">
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`status-pill ${isCompleted ? "completed" : "pending"}`}>
          {task.status}
        </span>
      </div>

      {task.description ? <p>{task.description}</p> : null}

      <div className="task-meta">
        <p>Created: {formatDate(task.createdAt)}</p>
        <p>Due: {formatDate(task.dueDate)}</p>
      </div>

      <div className="btn-row">
        <button className="btn secondary" onClick={() => onEdit(task)} disabled={loading}>
          Edit
        </button>
        <button className="btn secondary" onClick={() => onToggleStatus(task)} disabled={loading}>
          Mark as {isCompleted ? "Pending" : "Completed"}
        </button>
        <button className="btn danger" onClick={() => onDelete(task._id)} disabled={loading}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskItem;

