import { useState, useEffect } from "react";
import { Pencil, Trash2, CheckCircle2, Circle } from "lucide-react"; // icons

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [filter, setFilter] = useState("all");

  // ✅ Load tasks from localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) setTasks(savedTasks);
  }, []);

  // ✅ Save tasks to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask("");
  };

  // Toggle complete
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Edit task
  const editTask = (id, newText) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
    setEditingTaskId(null);
  };

  // Filter tasks
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-4">
          📝 My To-Do App
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Add a new task..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            className="flex-1 px-3 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500"
          />
          <button
            onClick={addTask}
            className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
          >
            Add
          </button>
        </div>

        {/* Filters */}
        <div className="flex justify-between mb-4">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-3 py-1 rounded-lg ${
                filter === "all" ? "bg-purple-600 text-white" : "bg-gray-200"
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-3 py-1 rounded-lg ${
                filter === "active" ? "bg-purple-600 text-white" : "bg-gray-200"
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter("completed")}
              className={`px-3 py-1 rounded-lg ${
                filter === "completed"
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              Completed
            </button>
          </div>
          <span className="text-sm text-gray-600">
            {tasks.filter((t) => !t.completed).length} left
          </span>
        </div>

        {/* Task List */}
        <ul className="space-y-2">
          {filteredTasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-gray-100 px-4 py-2 rounded-lg shadow-sm"
            >
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => toggleComplete(task.id)}
              >
                {task.completed ? (
                  <CheckCircle2 className="text-green-600" />
                ) : (
                  <Circle className="text-gray-400" />
                )}
                {editingTaskId === task.id ? (
                  <input
                    type="text"
                    defaultValue={task.text}
                    onBlur={(e) => editTask(task.id, e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && editTask(task.id, e.target.value)
                    }
                    autoFocus
                    className="px-2 py-1 rounded border border-gray-300"
                  />
                ) : (
                  <span
                    className={`${
                      task.completed
                        ? "line-through text-gray-400"
                        : "text-gray-800"
                    }`}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    setEditingTaskId(
                      editingTaskId === task.id ? null : task.id
                    )
                  }
                  className="text-blue-500 hover:text-blue-700"
                >
                  <Pencil size={18} />
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
