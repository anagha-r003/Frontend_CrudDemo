import { useDispatch, useSelector } from "react-redux";
import { logout } from "../auth/authSlice";
import { useEffect, useState } from "react";
import { createTask, updateTask, getTasks, deleteTask } from "./taskSlice";
import { useNavigate, useLocation } from "react-router-dom";
import { handleCommonLogout } from "../../utils/logout";

function TaskDashboard() {
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "High",
  });

  const [activeTab, setActiveTab] = useState("active");

  const [showForm, setShowForm] = useState(false);

  const [searchText, setSearchText] = useState("");

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const location = useLocation();

  useEffect(() => {
    dispatch(getTasks());
  }, [dispatch]);

  const { tasks, error } = useSelector((state) => state.tasks);

  const handleChange = (e) => {
    setTaskForm({
      ...taskForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!taskForm.title || !taskForm.description) {
      alert("All fields required");
      return;
    }

    dispatch(createTask(taskForm));

    setShowForm(false);

    // clear form
    setTaskForm({
      title: "",
      description: "",
      status: "Pending",
      priority: "High",
    });
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const filteredTasks = tasks
    .filter((task) =>
      activeTab === "active"
        ? task.status !== "Completed"
        : task.status === "Completed",
    )
    .filter((task) =>
      task.title.toLowerCase().includes(searchText.toLowerCase()),
    );

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd]">
      {/* TOP NAVBAR */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-[#0b1326] px-8 flex items-center justify-between z-50">
        <div className="flex items-center gap-8">
          {/* LOGO */}
          <h1 className="text-3xl font-bold text-[#c0c1ff]">TaskVault</h1>

          {/* NAV LINKS */}
          <div className="flex gap-6">
            <button
              onClick={() => navigate("/tasks")}
              className={`pb-1 ${
                location.pathname === "/tasks"
                  ? "border-b-2 border-[#4b4dd8] text-white"
                  : "text-gray-300"
              }`}
            >
              Tasks
            </button>

            <button
              onClick={() => navigate("/files")}
              className={`pb-1 ${
                location.pathname === "/files"
                  ? "border-b-2 border-[#4b4dd8] text-white"
                  : "text-gray-300"
              }`}
            >
              Files
            </button>
          </div>
        </div>

        {/* SEARCH */}
        {/* SEARCH + LOGOUT */}
        <div className="flex items-center gap-4">
          <input
            placeholder={
              location.pathname === "/tasks"
                ? "Search tasks..."
                : "Search files..."
            }
            className="bg-[#060e20] px-4 py-2 rounded w-64 outline-none"
          />

          <button
            onClick={handleCommonLogout}
            className="border border-red-400 text-red-300 px-4 py-2 rounded-lg hover:bg-red-500/10 transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      {/* SIDEBAR */}
      <aside className="fixed top-16 left-0 w-64 h-full bg-[#131b2e] p-6 hidden md:flex flex-col">
        <div className="mb-10">
          <h2 className="text-lg font-bold text-[#c0c1ff]">My Tasks</h2>
          <p className="text-[10px] uppercase tracking-widest text-gray-400">
            Manage Everything Smartly
          </p>
        </div>

        <button
          onClick={() => setActiveTab("active")}
          className={`px-4 py-3 rounded text-left mb-2 ${
            activeTab === "active" ? "bg-[#4b4dd8] text-white" : "text-gray-400"
          }`}
        >
          Active
        </button>

        <button
          onClick={() => setActiveTab("completed")}
          className={`px-4 py-3 rounded text-left ${
            activeTab === "completed"
              ? "bg-[#4b4dd8] text-white"
              : "text-gray-400"
          }`}
        >
          Completed
        </button>

        <button
          onClick={() => setShowForm(true)}
          className="mt-auto bg-[#4b4dd8] py-3 rounded mb-4"
        >
          + New Task
        </button>

        <button
          onClick={handleLogout}
          className="text-left text-gray-400 hover:text-white"
        >
          Logout
        </button>
      </aside>

      {/* MAIN */}
      <main className="pt-20 px-8 md:ml-64">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">
            {activeTab === "active" ? "Active" : "Completed"}
          </h1>
        </div>

        {/* TASK GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredTasks.length === 0 ? (
            <div className="border border-gray-700 rounded-xl p-8 text-center text-gray-500">
              Empty Logic Slot
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <div
                key={index}
                className="relative bg-[#171f33] rounded-xl p-6 border border-gray-700 shadow-lg"
              >
                {/* DELETE ICON */}
                <button
                  onClick={() => dispatch(deleteTask(task.id))}
                  className="absolute top-3 right-3 p-1.5 rounded-full text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
                  title="Delete Task"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    delete
                  </span>
                </button>

                {/* TASK TITLE */}
                <h3 className="text-xl font-bold mb-2">{task.title}</h3>

                {/* DESCRIPTION */}
                <p className="text-gray-400 mb-4">{task.description}</p>

                {/* STATUS + PRIORITY */}
                <div className="flex justify-between items-center">
                  <span className="text-xs bg-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full">
                    {task.status}
                  </span>

                  <span className="text-xs bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full">
                    {task.priority}
                  </span>
                </div>

                {/* COMPLETE BUTTON */}
                {task.status !== "Completed" && (
                  <button
                    onClick={() =>
                      dispatch(
                        updateTask({
                          id: task.id,
                          updates: { status: "Completed" },
                        }),
                      )
                    }
                    className="mt-4 bg-green-600 hover:bg-green-700 px-4 py-2 rounded text-sm transition-all"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            ))
          )}
        </div>

        {/* CREATE TASK FORM */}
        {showForm && (
          <section className="max-w-3xl">
            <div className="bg-[#222a3d] rounded-xl p-8">
              <h2 className="text-2xl font-bold mb-2">Create Task</h2>
              <p className="text-gray-400 text-sm mb-8">
                Define a new operation for the console to execute.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs uppercase text-gray-400">
                    Task Title
                  </label>
                  <input
                    name="title"
                    value={taskForm.title}
                    onChange={handleChange}
                    className="w-full mt-2 p-3 rounded bg-[#060e20]"
                    placeholder="Enter task title..."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase text-gray-400">
                      Status
                    </label>
                    <select
                      name="status"
                      value={taskForm.status}
                      onChange={handleChange}
                      className="w-full mt-2 p-3 rounded bg-[#060e20]"
                    >
                      <option>Pending</option>
                      <option>Completed</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs uppercase text-gray-400">
                      Priority
                    </label>
                    <select
                      name="priority"
                      value={taskForm.priority}
                      onChange={handleChange}
                      className="w-full mt-2 p-3 rounded bg-[#060e20]"
                    >
                      <option>High</option>
                      <option>Medium</option>
                      <option>Low</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase text-gray-400">
                    Task Description
                  </label>
                  <textarea
                    name="description"
                    value={taskForm.description}
                    onChange={handleChange}
                    rows="4"
                    className="w-full mt-2 p-3 rounded bg-[#060e20]"
                    placeholder="Describe the task..."
                  />
                </div>

                <div className="flex justify-end gap-4">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="focus:outline-none focus:ring-0 active:scale-95 transition-all"
                  >
                    Cancel
                  </button>

                  <button className="focus:outline-none focus:ring-0 active:scale-95 transition-all">
                    Initialize Task
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default TaskDashboard;
