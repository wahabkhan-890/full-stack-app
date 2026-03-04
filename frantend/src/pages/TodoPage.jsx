import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const TodoPage = () => {
  const navigate = useNavigate();
  const [todos, setTodos] = useState([]);
  const [todoForm, setTodoForm] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch todos from backend
  const fetchTodos = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/todo", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setTodos(data.todos || []);
    } catch (err) {
      console.log("Fetch todos error:", err);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }
    fetchTodos();
  }, [token, navigate]);

  const handleChange = (e) => {
    setTodoForm({ ...todoForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!todoForm.title || !todoForm.description) return;

    const url = editId
      ? `http://localhost:5000/api/todo/${editId}`
      : "http://localhost:5000/api/todo";
    const method = editId ? "PATCH" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ ...todoForm }), // ✅ userId handled in backend
      });
      if (res.ok) {
        fetchTodos();
        setTodoForm({ title: "", description: "" });
        setEditId(null);
      }
    } catch (err) {
      console.log("Submit todo error:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this todo?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/todo/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchTodos();
    } catch (err) {
      console.log("Delete todo error:", err);
    }
  };

  const handleEdit = (todo) => {
    setTodoForm({ title: todo.title, description: todo.description });
    setEditId(todo._id);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h1 className="text-xl font-semibold text-gray-800">My Tasks</h1>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm font-medium px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Back to Dashboard
          </button>
        </div>

        <div className="p-6">
          {/* Add/Edit Form */}
          <form
            onSubmit={handleSubmit}
            className="mb-8 p-4 bg-gray-50 border border-dashed border-gray-300 rounded-lg"
          >
            <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
              {editId ? "Update Task" : "Create New Task"}
            </h2>
            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={todoForm.title}
              onChange={handleChange}
              className="w-full mb-3 p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <textarea
              name="description"
              placeholder="What needs to be done?"
              value={todoForm.description}
              onChange={handleChange}
              className="w-full mb-3 p-3 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows="2"
            />
            <button
              type="submit"
              className="w-full bg-slate-800 text-white font-medium py-2 rounded-md hover:bg-slate-900 transition-colors"
            >
              {editId ? "Save Changes" : "Add to List"}
            </button>
          </form>

          {/* Todo List */}
          <div className="space-y-4">
            {todos.length === 0 ? (
              <p className="text-center text-gray-400 py-10">
                No tasks found.
              </p>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo._id}
                  className="group flex justify-between items-center p-4 border border-gray-200 rounded-lg hover:border-blue-200 hover:shadow-sm transition-all"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-gray-800 text-lg">
                        {todo.title}
                      </h3>
                      {editId === todo._id && (
                        <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold border border-green-200">
                          EDITING MODE
                        </span>
                      )}
                    </div>
                    <p className="text-gray-500 text-sm mt-1">{todo.description}</p>
                  </div>

                  {/* Buttons */}
                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(todo)}
                      className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(todo._id)}
                      className="p-2 bg-red-50 text-red-500 border border-red-100 rounded-md hover:bg-red-100 transition-colors"
                      title="Delete Task"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TodoPage;
