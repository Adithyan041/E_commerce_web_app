import React, { useState, useContext,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../Contextapi/Authcontext";
import { toast } from "react-toastify";
import fashionImg from "../assets/auth.jpg";

const Login = () => {
  const navigate = useNavigate();
  const { loginUsers,admin} = useContext(Authcontext);

  const [formdata, setformdata] = useState({ email: "", password: "" });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formdata.email || !formdata.password) {
      return toast.error("Please fill all fields");
    }
      const adminResult = admin(formdata);
  if (adminResult?.success) return navigate("/admin");

  // ✅ If not admin, try normal user login
  const result = loginUsers(formdata);
  if (result) navigate("/");
  };
   useEffect(() => {
    document.body.style.overflow = "hidden";  // Prevent scroll
    return () => {
      document.body.style.overflow = "auto";  // Restore scroll
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row relative bg-[#0a0e17] overflow-hidden md:overflow-auto">
      {/* Gradient Overlay covering the whole container */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-indigo-700/10 to-transparent pointer-events-none z-0"></div>

      {/* Left Section – Fashion Image */}
      <div
        className="hidden md:block md:w-1/2 overflow-hidden rounded-tr-3xl rounded-br-full relative z-10"
        style={{
          backgroundImage: `url(${fashionImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Right Section – Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-10 relative z-10">
        <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 w-full max-w-md text-white">
          <h2 className="text-4xl font-semibold mb-6 text-center uppercase tracking-wide">
            Login
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              onChange={handleInput}
              name="email"
              value={formdata.email}
              type="email"
              placeholder="Email Address"
              className="bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
            <input
              onChange={handleInput}
              name="password"
              value={formdata.password}
              type="password"
              placeholder="Password"
              className="bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-indigo-700 hover:to-blue-600 transition-all duration-300 text-white py-2 rounded-md font-medium tracking-wide shadow-md hover:shadow-blue-500/30"
            >
              Sign In
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            Don’t have an account?{" "}
            <a href="/Signup" className="text-blue-400 hover:underline">
              Sign Up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
