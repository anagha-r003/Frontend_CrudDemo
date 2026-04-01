import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearError } from "./authSlice";

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordChecks = {
    length: form.password.length >= 8,
    uppercase: /[A-Z]/.test(form.password),
    lowercase: /[a-z]/.test(form.password),
    digit: /[0-9]/.test(form.password),
    special: /[!@#$%^&*]/.test(form.password),
  };

  const strengthScore = Object.values(passwordChecks).filter(Boolean).length;

  const strengthText =
    strengthScore <= 2 ? "Weak" : strengthScore <= 4 ? "Medium" : "Strong";

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const { error } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();

    // validation
    if (!form.username || !form.password || !form.confirmPassword) {
      alert("All fields required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    if (strengthScore < 5) {
      alert("Password must satisfy all requirements");
      return;
    }

    // 🔥 CALL BACKEND
    dispatch(
      registerUser({
        username: form.username,
        password: form.password,
        confirmPassword: form.confirmPassword,
      }),
    ).then((res) => {
      if (res.meta.requestStatus === "fulfilled") {
        navigate("/");
      }
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#060e20] text-white p-6">
      <div className="w-full max-w-[900px] grid md:grid-cols-2 bg-[#0f1930] rounded-xl overflow-hidden">
        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-center p-10 bg-[#060e20]">
          <h1 className="text-4xl font-bold mb-4">
            Get <span className="text-cyan-400">Started</span>
          </h1>
          <p className="text-gray-400">
            Create your account to access the system.
          </p>
        </div>

        {/* RIGHT SIDE FORM */}
        <div className="p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-2">Create Account</h2>
          <p className="text-gray-400 mb-6">Enter your credentials</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* USERNAME */}
            <div>
              <label className="text-xs text-gray-400">Username</label>
              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="john_architect"
                className="w-full mt-2 p-3 rounded bg-[#192540]"
              />
            </div>

            {/* PASSWORD + CONFIRM */}
            <div className="grid grid-cols-2 gap-4">
              {/* PASSWORD */}
              <div>
                <label className="text-xs text-gray-400">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full mt-2 p-3 rounded bg-[#192540]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-4 text-gray-400"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label className="text-xs text-gray-400">Confirm</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    className="w-full mt-2 p-3 rounded bg-[#192540]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowConfirm(!showConfirm)}
                    className="absolute right-3 top-4 text-gray-400"
                  >
                    <span className="material-symbols-outlined">
                      {showConfirm ? "visibility_off" : "visibility"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {form.password && (
              <div className="px-1 py-1 space-y-3">
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  Password Requirements
                </p>

                <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <p
                    className={
                      passwordChecks.length ? "text-green-400" : "text-gray-400"
                    }
                  >
                    • 8+ characters
                  </p>
                  <p
                    className={
                      passwordChecks.uppercase
                        ? "text-green-400"
                        : "text-gray-400"
                    }
                  >
                    • One uppercase
                  </p>
                  <p
                    className={
                      passwordChecks.lowercase
                        ? "text-green-400"
                        : "text-gray-400"
                    }
                  >
                    • One lowercase
                  </p>
                  <p
                    className={
                      passwordChecks.digit ? "text-green-400" : "text-gray-400"
                    }
                  >
                    • One digit
                  </p>
                  <p
                    className={
                      passwordChecks.special
                        ? "text-green-400"
                        : "text-gray-400"
                    }
                  >
                    • One special char
                  </p>
                </div>

                {/* Strength Bar */}
                <div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <div
                        key={level}
                        className={`h-1 flex-1 rounded-full ${
                          strengthScore >= level ? "bg-cyan-400" : "bg-gray-700"
                        }`}
                      ></div>
                    ))}
                  </div>

                  <p className="text-[10px] text-cyan-400 mt-2 uppercase">
                    Strength: {strengthText}
                  </p>
                </div>
              </div>
            )}

            {/* TERMS */}
            <div className="flex items-center gap-2">
              <input type="checkbox" />
              <span className="text-sm text-gray-400">I agree to Terms</span>
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            {/* BUTTON */}
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 rounded font-bold"
            >
              Sign Up
            </button>
          </form>

          {/* BACK TO LOGIN */}
          <div className="mt-6 text-center">
            <span className="text-gray-400 text-sm">
              Already have an account?
            </span>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-cyan-400 ml-2"
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
