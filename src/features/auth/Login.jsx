import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, clearError } from "./authSlice";

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const dispatch = useDispatch();

  const { error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Basic Validation
    if (!form.username || !form.password) {
      alert("All fields are required");
      return;
    }

    dispatch(loginUser(form)).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/tasks");
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-[#060e20] text-white">
      {/* Title */}
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-bold text-purple-400 mb-2">TaskVault</h1>
        <p className="text-sm uppercase tracking-widest text-gray-400">
          SMART TASK & FILE WORKSPACE
        </p>
      </div>

      {/* Login Box */}
      <div className="w-full max-w-[440px] bg-[#192540] p-10 rounded-xl backdrop-blur">
        <h2 className="text-2xl font-semibold mb-1">Login to Your Workspace</h2>
        <p className="text-sm text-gray-400 mb-6">
          Access your tasks, uploads, and files securely.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Username */}
          <div>
            <label className="text-xs uppercase text-gray-400">Username</label>
            <input
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="username"
              className="w-full mt-2 p-3 rounded bg-[#0f1930]"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="••••••"
              className="w-full mt-2 p-3 rounded bg-[#0f1930] outline-none focus:ring-2 focus:ring-cyan-400"
            />

            {/* 👁️ Professional Toggle */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-4 text-gray-400 hover:text-white"
            >
              <span className="material-symbols-outlined">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>

          {error && <p className="text-red-400 text-sm mt-2">{error}</p>}

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-purple-500 py-3 rounded font-bold"
          >
            Login
          </button>

          <div className="text-center mt-6 text-sm">
            <span className="text-gray-400">Don't have an account?</span>

            <button
              type="button"
              className="text-purple-400 hover:text-purple-300 font-medium ml-1 underline"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
