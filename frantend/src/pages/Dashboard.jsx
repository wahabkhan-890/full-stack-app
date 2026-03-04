import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  // Fetch all users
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

  // Logout
  const handleLogout = async () => {
    await fetch("http://localhost:5000/api/auth/logout", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.removeItem("token");
    navigate("/login");
  };

  // Delete User
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user and all todos?")) return;
    try {
      const res = await fetch(`http://localhost:5000/api/users/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };

  // Go To Todos
  const handleGoToTodos = (id) => {
    navigate(`/todo/${id}`);
  };

  return (
    <div className="min-h-screen bg-[#f3f4f6] p-6 md:p-10 font-sans">
      {/* Main Container */}
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* Header Section */}
        <div className="px-8 py-5 border-b border-gray-100 flex justify-between items-center bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900">User Management</h2>
            <p className="text-sm text-gray-500">Manage your team and their tasks</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-gray-600 hover:text-red-600 border border-gray-300 px-4 py-2 rounded-md hover:bg-red-50 transition-all"
          >
            Logout
          </button>
        </div>

        {error && (
          <div className="m-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-lg text-center text-sm">
            {error}
          </div>
        )}

        {/* User Content Area */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.length === 0 ? (
              <p className="col-span-full text-center py-10 text-gray-400">No users found.</p>
            ) : (
              users.map((user) => (
                <div
                  key={user._id}
                  className="flex flex-col items-center p-6 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-md transition-all bg-white"
                >
                  {/* User Profile Image */}
                  <img
                    src={user.image || "https://via.placeholder.com/100"}
                    alt={user.name}
                    className="w-20 h-20 rounded-full object-cover border border-gray-100 mb-4"
                  />

                  {/* User Info */}
                  <div className="text-center mb-4">
                    <h3 className="font-bold text-gray-800">{user.name}</h3>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    <span className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-bold uppercase mt-1 inline-block">
                      Team
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleGoToTodos(user._id)}
                      className="px-4 py-2 text-xs font-semibold border border-gray-300 rounded-md hover:bg-gray-50 text-gray-700 transition-colors"
                    >
                      View Todos
                    </button>
                    <button
                      onClick={() => handleDeleteUser(user._id)}
                      className="p-2 bg-red-50 text-red-500 border border-red-100 rounded-md hover:bg-red-200 transition-colors"
                      title="Delete User"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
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

export default Dashboard;
