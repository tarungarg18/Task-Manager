import TaskItem from "./TaskItem";

const filters = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Completed", value: "completed" }
];

const TaskList = ({
  tasks,
  filter,
  onFilterChange,
  onEdit,
  onDelete,
  onToggleStatus,
  loading,
  actionLoadingId
}) => {
  return (
    <section>
      <h2>Your Tasks</h2>
      <div className="btn-row filter-row">
        {filters.map((item) => (
          <button
            key={item.value}
            className={`btn secondary ${filter === item.value ? "active" : ""}`}
            onClick={() => onFilterChange(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {loading ? <p className="empty">Loading tasks...</p> : null}

      {!loading && tasks.length === 0 ? (
        <p className="empty">No tasks found for this filter.</p>
      ) : null}

      <div className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
            loading={actionLoadingId === task._id}
          />
        ))}
      </div>
    </section>
  );
};

export default TaskList;
