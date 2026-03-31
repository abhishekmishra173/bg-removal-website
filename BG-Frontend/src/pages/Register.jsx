import React, { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets/assets";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { handleRegister } = useContext(AppContext);
  const navigate = useNavigate();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    await handleRegister(name, email, password);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <form
        onSubmit={onSubmitHandler}
        className="bg-slate-900 p-10 rounded-3xl text-white w-full max-w-md flex flex-col gap-5 border border-slate-800 shadow-2xl"
      >
        <div className="flex flex-col items-center gap-2 mb-2">
          <img src={assets.logo} alt="" className="w-32 mb-4" />
          <h1 className="text-2xl font-bold text-blue-400">Create Account</h1>
        </div>

        <div className="flex flex-col gap-3">
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            className="bg-slate-800 border border-slate-700 p-3 rounded-xl focus:outline-none focus:border-blue-500"
            type="text"
            placeholder="Full Name"
            required
          />
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            className="bg-slate-800 border border-slate-700 p-3 rounded-xl focus:outline-none focus:border-blue-500"
            type="email"
            placeholder="Email Address"
            required
          />
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            className="bg-slate-800 border border-slate-700 p-3 rounded-xl focus:outline-none focus:border-blue-500"
            type="password"
            placeholder="Password"
            required
          />
        </div>

        <button className="bg-blue-600 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all">
          Create Account
        </button>

        <p className="text-sm text-center text-slate-400">
          Already have an account?
          <span
            onClick={() => navigate("/login")}
            className="text-blue-400 cursor-pointer hover:underline ml-1"
          >
            Login here
          </span>
        </p>
      </form>
    </div>
  );
};

export default Register;
