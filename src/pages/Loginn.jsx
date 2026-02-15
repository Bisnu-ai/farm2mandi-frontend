import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/api";
import Bg from "../assets/registerBG.png";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const back = () => {
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await loginUser(form);
      // Assuming successful login returns user data or token
      // Redirect to dashboard or home]
      if(response.success) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data));
        // console.log("login respone: ", response);
        navigate("/dashboard");
      }
      
    } catch (err) {
      setError(err.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${Bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-8 rounded-xl shadow-2xl w-96 backdrop-blur-xl border-2"
      >
        <button
          type="button"
          onClick={back}
          className="hover:opacity-80 cursor-pointer text-2xl mb-4"
        >
          🔙
        </button>

        <h2 className="text-2xl font-bold mb-2 text-white">Welcome Back</h2>
        <p className="text-white mb-6">
          Enter your credentials to access your account
        </p>

        {error && (
          <div className="bg-red-500 text-white p-3 rounded mb-4">
            {error}
          </div>
        )}

        <label className="block text-white mb-2">email</label>
        <input
          className="w-full border p-2 rounded mb-4"
          placeholder="Enter email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />

        <label className="block text-white mb-2">Password</label>
        <input
          type="password"
          placeholder="Enter password"
          className="w-full border p-2 rounded mb-6"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-400 hover:bg-emerald-500 disabled:bg-emerald-300 disabled:cursor-not-allowed cursor-pointer font-bold text-black py-2 rounded transition-colors"
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
