import { useState } from "react";
import { registerUser } from "../services/api";
import bg from "../assets/registerBG.png";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    role: "FARMER",
  });

  const back = () => {
    navigate("/");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // console.log("formdata: ", form);
      const response = await registerUser(form);
      
      if (response.success) {
        alert(response.message || "Registration successful!");
        // Redirect to dashboard or login
        navigate("/dashboard");
      }
    } catch (err) {
      setError(err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex justify-center items-center"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="
          border border-white/30
          p-8
          rounded-2xl
          shadow-2xl
          w-96
          backdrop-blur-xl
          bg-white/20
        "
      >
        <button 
          type="button" 
          onClick={back} 
          className="hover:opacity-80 cursor-pointer text-2xl mb-4"
        >
          🔙
        </button>

        <h2 className="text-2xl font-bold mb-2 text-white">
          Create Account
        </h2>
        <p className="text-green-100 mb-6">
          Join the network today
        </p>

        {error && (
          <div className="bg-red-500 text-white p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {/* Full Name */}
        <input
          value={form.name}
          className="w-full border border-white/30 p-2 rounded mb-3 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />

        {/* phone */}
        <input
          type="tel"
          value={form.phone}
          className="w-full border border-white/30 p-2 rounded mb-3 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          placeholder="phone (10 digits)"
          pattern="[0-9]{10}"
          maxLength="10"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          required
        />

        {/* email */}
        <input
          value={form.email}
          className="w-full border border-white/30 p-2 rounded mb-3 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          placeholder="email"
          onChange={(e) => setForm({ ...form, email: e.target.value.toLowerCase() })}
          required
        />

        {/* Password */}
        <input
          type="password"
          value={form.password}
          className="w-full border border-white/30 p-2 rounded mb-3 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          placeholder="Password (min 6 characters)"
          minLength="6"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          required
        />

        {/* Role */}
        <select
          value={form.role}
          className="w-full border border-white/30 p-2 rounded mb-6 bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="FARMER" className="text-black">
            Farmer
          </option>
          <option value="MANDI" className="text-black">
            Mandi Owner
          </option>
        </select>

        {/* Button */}
        <button
          type="submit"
          disabled={loading}
          className="
            w-full
            bg-emerald-400
            hover:bg-emerald-300
            disabled:bg-emerald-300
            disabled:cursor-not-allowed
            cursor-pointer
            font-bold
            text-black
            py-2
            rounded
            transition
          "
        >
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}