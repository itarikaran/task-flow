import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET - Fetch Tasks
  const fetchTasks = async () => {
    try {
      const response = await fetch(`${API_URL}/api/tasks`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch tasks");
      }

      setTasks(data.tasks);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // POST - Add Task
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, description }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to create task");
      }

      setTitle("");
      setDescription("");

      await fetchTasks();
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-2xl">

        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          TaskFlow
        </h1>

        {/* Add Task Form */}
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-xl bg-white p-6 shadow"
        >
          <h2 className="mb-4 text-xl font-semibold">
            Add New Task
          </h2>

          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mb-4 w-full rounded-lg border p-3"
          />

          <textarea
            placeholder="Task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mb-4 w-full rounded-lg border p-3"
            rows="3"
          />

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Task"}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <p className="mb-4 text-red-600">{error}</p>
        )}

        {/* Task List */}
        <h2 className="mb-4 text-xl font-semibold">
          My Tasks ({tasks.length})
        </h2>

        <div className="space-y-4">
          {tasks.map((task) => (
            <div
              key={task._id}
              className="rounded-xl bg-white p-5 shadow"
            >
              <h3 className="font-semibold text-gray-900">
                {task.title}
              </h3>

              <p className="mt-2 text-gray-600">
                {task.description || "No description"}
              </p>

              <span className="mt-3 inline-block rounded-full bg-yellow-100 px-3 py-1 text-sm text-yellow-800">
                {task.status}
              </span>
            </div>
          ))}

          {tasks.length === 0 && (
            <p className="text-gray-500">
              No tasks available. Add your first task!
            </p>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;