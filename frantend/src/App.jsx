import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard";
import TodoPage from "./pages/TodoPage"
import ProtectedRoutes from "./components/ProtectedRoutes";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoutes>
              <Dashboard />
            </ProtectedRoutes>
          }
        />
        {/* ✅ Add TodoPage route */}
        <Route
         // path="/todo/:userId"
          path="/todo/:userId"
          element={
            <ProtectedRoutes>
              <TodoPage />
            </ProtectedRoutes>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
