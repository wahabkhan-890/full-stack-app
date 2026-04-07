import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const TodoPage = () => {
  const navigate = useNavigate();
  const { userId } = useParams();
  const [todos, setTodos] = useState([]);
  const [todoForm, setTodoForm] = useState({ title: "", description: "" });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

 const fetchTodos = async () => {
  try {
    const url = userId
      ? `http://localhost:5000/api/todo/user/${userId}`
      : "http://localhost:5000/api/todo";

    const res = await fetch(url, {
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
  }, [token, navigate,userId]);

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
        body: JSON.stringify({ ...todoForm }),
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
    <div className="min-h-screen bg-[#000000] p-6 md:p-10 flex flex-col items-center text-white">
      
      <div className="w-full max-w-2xl bg-[#000000] overflow-hidden">
        
        {/* Header */}
        <div className="px-4 py-6 flex justify-between items-center bg-[#000000]">
          <h1 className="text-2xl font-bold text-white">My Tasks</h1>

          <button
            onClick={() => navigate("/dashboard")}
            className="text-xs font-bold text-white border border-gray-800 px-4 py-2 rounded-full hover:bg-gray-900 transition-all uppercase tracking-wider"
          >
            Back
          </button>
        </div>

        <div className="p-4">
          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mb-8 p-6 bg-[#1a1a1a] rounded-2xl shadow-2xl"
          >
            <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">
              {editId ? "Update Task" : "Create Task"}
            </h2>

            <input
              type="text"
              name="title"
              placeholder="Task Title"
              value={todoForm.title}
              onChange={handleChange}
              className="w-full mb-3 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
            />

            <textarea
              name="description"
              placeholder="What needs to be done?"
              value={todoForm.description}
              onChange={handleChange}
              className="w-full mb-4 p-3 bg-black border border-gray-800 rounded-lg text-white focus:outline-none focus:border-[#00ffcc]"
              rows="2"
            />

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold bg-[#00ffcc] text-black rounded-full hover:bg-[#00d4aa] transition-colors uppercase tracking-widest"
            >
              {editId ? "Save Changes" : "Add Task"}
            </button>
          </form>

          {/* Todo List */}
          <div className="space-y-4">
            {todos.length === 0 ? (
              <p className="text-center text-gray-500 py-10">
                No tasks found.
              </p>
            ) : (
              todos.map((todo) => (
                <div
                  key={todo._id}
                  className="group flex justify-between items-center p-5 rounded-2xl bg-[#1a1a1a] shadow-2xl transition-all"
                >
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-white text-lg">
                        {todo.title}
                      </h3>

                      {editId === todo._id && (
                        <span className="text-[10px] bg-[#00ffcc] text-black px-2 py-0.5 rounded-full font-bold">
                          EDITING
                        </span>
                      )}
                    </div>

                    <p className="text-gray-500 text-sm mt-1">
                      {todo.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 ml-4">
                    <button
                      onClick={() => handleEdit(todo)}
                      className="px-4 py-2 text-xs font-bold border border-gray-700 rounded-full hover:bg-gray-900 text-gray-300 transition-all uppercase"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(todo._id)}
                      className="px-3 py-2 text-[10px] text-gray-600 hover:text-red-500 uppercase font-bold transition-colors"
                    >
                      Delete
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
