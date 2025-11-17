import React, { useState, useContext,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "../Contextapi/Authcontext";
import { toast } from "react-toastify";
import signupImg from "../assets/auth.jpg"; 

const Signup = () => {
  const navigate = useNavigate();
  const { registerUsers } = useContext(Authcontext);

  const [formdata, setformdata] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setformdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formdata.name || !formdata.email || !formdata.password) {
      return toast.error("Please fill all fields!");
    }
    registerUsers(formdata);
    setformdata({ name: "", email: "", password: "" });
    toast.success("Registration successful!");
    setTimeout(() => {
      navigate("/Login");
    }, 1500);
  };
     useEffect(() => {
      document.body.style.overflow = "hidden";  // Prevent scroll
      return () => {
        document.body.style.overflow = "auto";  // Restore scroll
      };
    }, []);
  return (
    <div className="min-h-screen flex flex-col md:flex-row relative bg-[#0a0e17]">
      {/* Gradient Overlay covering the whole container */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-purple-600/10 to-transparent pointer-events-none z-0"></div>

      {/* Left Section – Fashion Image */}
      <div
        className="hidden md:block md:w-1/2 overflow-hidden rounded-tr-3xl rounded-br-full relative z-10"
        style={{
          backgroundImage: `url(${signupImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Right Section – Signup Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center px-6 py-10 relative z-10">
        <div className="relative bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl shadow-2xl p-8 w-full max-w-md text-white">
          <h2 className="text-4xl font-semibold mb-6 text-center uppercase tracking-wide">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <input
              name="name"
              value={formdata.name}
              onChange={handleInput}
              type="text"
              placeholder="Full Name"
              className="bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
            <input
              name="email"
              value={formdata.email}
              onChange={handleInput}
              type="email"
              placeholder="Email Address"
              className="bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />
            <input
              name="password"
              value={formdata.password}
              onChange={handleInput}
              type="password"
              placeholder="Password"
              className="bg-transparent border border-gray-600 rounded-md px-4 py-2 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            />

            <button
              type="submit"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-pink-700 hover:to-purple-700 transition-all duration-300 text-white py-2 rounded-md font-medium tracking-wide shadow-md hover:shadow-pink-500/30"
            >
              Sign Up
            </button>
          </form>

          <p className="text-center text-gray-400 text-sm mt-6">
            Already have an account?{" "}
            <a href="/Login" className="text-pink-400 hover:underline">
              Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
