import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import TaskDashboard from "./features/tasks/TaskDashboard";
import FileDashboard from "./features/files/FileDashboard";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/tasks" element={<TaskDashboard />} />
        <Route path="/files" element={<FileDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
