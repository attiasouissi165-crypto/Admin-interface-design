import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const Adminlogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const url = "http://localhost:7000/api/admin/login";

  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    if (token) {
      navigate("/admin/list");
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(url, { email, password });

      if (data.success) {
        if (!data.user) {
          toast.error("User is not an Admin!");
          return;
        }
        localStorage.setItem("adminToken", data.token);
        toast.success("Login successful!");
        navigate("/admin/list");
      } else {
        toast.error(data.message || "Login failed");
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Login error");
      } else {
        toast.error("Network error. Please try again.");
      }
      console.error("Admin login error:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      <Toaster position="top-right" />
      <form
        onSubmit={handleSubmit}
        className="relative z-10 bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl p-8 rounded-2xl text-white w-96 flex flex-col items-center"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Admin Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/20 border border-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-white"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 rounded-lg bg-white/20 border border-white/20 placeholder-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-white"
          required
        />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-3 rounded-lg font-semibold shadow-lg hover:shadow-pink-500/30 transition-all duration-300 hover:scale-[1.02]"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Adminlogin;
