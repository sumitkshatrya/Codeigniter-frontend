import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import AuthProvider from "./AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import RegisterTeacher from "./pages/RegisterTeacher";
import UsersTable from "./pages/UsersTable";
import TeachersTable from "./pages/TeachersTable";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav className="p-4 flex gap-4 border-b">
          <Link to="/users">Users</Link>
          <Link to="/teachers">Teachers</Link>
          <Link to="/register">Register User</Link>
          <Link to="/register-teacher">Register Teacher</Link>
          <Link to="/login">Login</Link>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register-teacher" element={<RegisterTeacher />} />
          <Route path="/users" element={<ProtectedRoute><UsersTable /></ProtectedRoute>} />
          <Route path="/teachers" element={<ProtectedRoute><TeachersTable /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
