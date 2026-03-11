import { useEffect, useState } from "react";
import { authApi, taskApi } from "./api";
import AuthForm from "./components/AuthForm";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

const TOKEN_KEY = "task_manager_token";

const App = () => {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selectedTask, setSelectedTask] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [tasksLoading, setTasksLoading] = useState(false);
  const [taskFormLoading, setTaskFormLoading] = useState(false);
  const [taskActionLoadingId, setTaskActionLoadingId] = useState(null);
  const [error, setError] = useState("");

  const logout = (message = "") => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
    setTasks([]);
    setSelectedTask(null);
    setError(message);
    setAuthLoading(false);
  };

  const loadTasks = async (authToken, status = filter) => {
    setTasksLoading(true);
    setError("");
    try {
      const data = await taskApi.getAll(authToken, status);
      setTasks(data.tasks || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setTasksLoading(false);
    }
  };

  useEffect(() => {
    const init = async () => {
      if (!token) {
        setAuthLoading(false);
        return;
      }

      try {
        const data = await authApi.me(token);
        setUser(data.user);
      } catch (err) {
        logout("Session expired. Please log in again.");
        return;
      } finally {
        setAuthLoading(false);
      }
    };

    init();
  }, [token]);

  useEffect(() => {
    if (!token || !user) return;
    loadTasks(token, filter);
  }, [token, user, filter]);

  const handleAuthSuccess = ({ token: authToken, user: authenticatedUser }) => {
    localStorage.setItem(TOKEN_KEY, authToken);
    setToken(authToken);
    setUser(authenticatedUser);
    setError("");
  };

  const handleTaskSubmit = async (payload) => {
    if (!token) return;
    setTaskFormLoading(true);
    setError("");

    try {
      if (selectedTask) {
        await taskApi.update(token, selectedTask._id, payload);
      } else {
        await taskApi.create(token, payload);
      }
      setSelectedTask(null);
      await loadTasks(token, filter);
    } catch (err) {
      setError(err.message);
    } finally {
      setTaskFormLoading(false);
    }
  };

  const handleStatusToggle = async (task) => {
    if (!token) return;
    setTaskActionLoadingId(task._id);
    setError("");

    try {
      const nextStatus = task.status === "Completed" ? "Pending" : "Completed";
      await taskApi.updateStatus(token, task._id, nextStatus);
      await loadTasks(token, filter);
    } catch (err) {
      setError(err.message);
    } finally {
      setTaskActionLoadingId(null);
    }
  };

  const handleDelete = async (taskId) => {
    if (!token) return;
    setTaskActionLoadingId(taskId);
    setError("");

    try {
      await taskApi.remove(token, taskId);
      if (selectedTask?._id === taskId) {
        setSelectedTask(null);
      }
      await loadTasks(token, filter);
    } catch (err) {
      setError(err.message);
    } finally {
      setTaskActionLoadingId(null);
    }
  };

  if (!token) {
    return (
      <main className="app-shell center-screen">
        <AuthForm onAuthSuccess={handleAuthSuccess} />
        {error ? <p className="error-banner">{error}</p> : null}
      </main>
    );
  }

  if (authLoading) {
    return (
      <main className="app-shell center-screen">
        <div className="panel">
          <p className="muted">Loading...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <section className="topbar panel">
        <div>
          <h1>Task Dashboard</h1>
          <p className="muted">Welcome, {user?.name}</p>
        </div>
        <button className="btn secondary" onClick={() => logout()}>
          Logout
        </button>
      </section>

      {error ? <p className="error-banner">{error}</p> : null}

      <section className="layout-grid">
        <div className="panel">
          <h2>{selectedTask ? "Edit Task" : "Create Task"}</h2>
          <TaskForm
            key={selectedTask?._id || "create"}
            initialTask={selectedTask}
            onSubmit={handleTaskSubmit}
            onCancel={() => setSelectedTask(null)}
            loading={taskFormLoading}
            isEditing={Boolean(selectedTask)}
          />
        </div>

        <div className="panel">
          <TaskList
            tasks={tasks}
            filter={filter}
            onFilterChange={setFilter}
            onEdit={setSelectedTask}
            onDelete={handleDelete}
            onToggleStatus={handleStatusToggle}
            loading={tasksLoading}
            actionLoadingId={taskActionLoadingId}
          />
        </div>
      </section>
    </main>
  );
};

export default App;
