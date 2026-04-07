import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setUsers(data.users || []);
      } else {
        setError(data.message || "Unauthorized");
      }
    } catch (err) {
      setError("Server error!");
      console.log(err);
    }
  };

  useEffect(() => {
    if (!token) {
      navigate("/login", { replace: true });
      return;
    }
    fetchUsers();
  }, [navigate, token]);

  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.removeItem("token");
    navigate("/login");
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user and all todos?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/auth/delete/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  const handleGoToTodos = (id) => {
    navigate(`/todo/${id}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-[#0f172a] to-black p-6 md:p-10 font-sans text-white">
      
      <div className="max-w-6xl mx-auto bg-[#0a0a0a]/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-800 overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-6 flex justify-between items-center bg-[#0a0a0a]/80 border-b border-gray-800">
          <div>
            <h2 className="text-2xl font-bold tracking-wide">User Management</h2>
            <p className="text-sm text-gray-400">Manage your team and their tasks</p>
          </div>

          <button
            onClick={handleLogout}
            className="text-xs font-semibold text-white border border-gray-700 px-5 py-2 rounded-full hover:bg-red-600 hover:border-red-600 transition-all uppercase tracking-widest shadow-md"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="m-6 p-4 bg-red-900/20 border border-red-800 text-red-400 rounded-xl text-center text-sm shadow-md">
            {error}
          </div>
        )}

        {/* Users */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {users.length === 0 ? (
              <p className="col-span-full text-center py-10 text-gray-500 text-sm">
                No users found.
              </p>
            ) : (
              users.map((user) => (
                <div
                  key={user._id}
                  className="group flex flex-col items-center p-8 rounded-3xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-gray-800 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  
                  {/* Avatar */}
                  <img
                    src={user.image || "https://via.placeholder.com/100"}
                    alt={user.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-[#111] shadow-lg mb-4 group-hover:scale-105 transition-transform"
                  />

                  {/* Info */}
                  <div className="text-center mb-6">
                    <h3 className="text-lg font-bold tracking-tight">
                      {user.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {user.email}
                    </p>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-col w-full gap-3">
                    
                    <button
                      onClick={() => handleGoToTodos(user._id)}
                      className="w-full py-3 text-sm font-bold bg-gradient-to-r from-[#00ffcc] to-[#00d4aa] text-black rounded-full hover:scale-[1.02] transition-all uppercase tracking-widest shadow-md"
                    >
                      View Todos
                    </button>

                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="w-full py-2 text-[10px] text-gray-500 hover:text-red-500 transition-colors uppercase font-bold tracking-tight"
                    >
                      Remove User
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

export default Dashboard;
