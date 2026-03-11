import { useEffect, useState } from "react";

const formatDateForInput = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
};

const TaskForm = ({ initialTask, onSubmit, onCancel, loading, isEditing }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    dueDate: ""
  });

  useEffect(() => {
    if (!initialTask) {
      setFormData({
        title: "",
        description: "",
        status: "Pending",
        dueDate: ""
      });
      return;
    }

    setFormData({
      title: initialTask.title || "",
      description: initialTask.description || "",
      status: initialTask.status || "Pending",
      dueDate: formatDateForInput(initialTask.dueDate)
    });
  }, [initialTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit({
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: formData.status,
      dueDate: formData.dueDate || null
    });
  };

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <label htmlFor="title">
        Title
        <input
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          maxLength={120}
          placeholder="e.g. Complete assignment report"
        />
      </label>

      <label htmlFor="description">
        Description
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          maxLength={1000}
          placeholder="Optional details"
        />
      </label>

      <label htmlFor="status">
        Status
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
        </select>
      </label>

      <label htmlFor="dueDate">
        Due Date (Optional)
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleChange}
        />
      </label>

      <div className="btn-row">
        <button className="btn primary" type="submit" disabled={loading}>
          {loading ? "Saving..." : isEditing ? "Update Task" : "Create Task"}
        </button>
        {isEditing ? (
          <button
            className="btn secondary"
            type="button"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel Edit
          </button>
        ) : null}
      </div>
    </form>
  );
};

export default TaskForm;

