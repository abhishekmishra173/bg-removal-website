import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets/assets";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); // Added loading state

  const { handleLogin } = useContext(AppContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await handleLogin(email, password);
      // Logic for successful login (like navigate('/dashboard'))
      // is usually handled inside handleLogin or here.
    } catch (error) {
      console.error("Login attempt failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form
        onSubmit={onSubmitHandler}
        className="bg-slate-900 p-10 rounded-3xl text-white w-full max-w-md flex flex-col gap-6 border border-slate-800 shadow-2xl"
      >
        <div className="flex flex-col items-center gap-2 mb-4">
          <h1 className="text-3xl font-bold text-blue-400">Welcome Back</h1>
          <p className="text-sm text-slate-400">Please enter your details</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-400 ml-1">
              Email Address
            </label>
            <input
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="bg-slate-800 border border-slate-700 p-3 rounded-xl focus:outline-none focus:border-blue-500 transition-all"
              type="email"
              placeholder="name@company.com"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-400 ml-1">
              Password
            </label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="bg-slate-800 border border-slate-700 p-3 rounded-xl focus:outline-none focus:border-blue-500 transition-all"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        {/* Added cursor-pointer and disabled state for better UX */}
        <button
          disabled={loading}
          className={`bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 active:scale-95 transition-all mt-2 cursor-pointer ${loading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-sm text-center text-slate-400">
          Don't have an account?
          <span
            onClick={() => navigate("/register")}
            className="text-blue-400 cursor-pointer hover:underline ml-1 font-medium"
          >
            Sign up for free
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;
