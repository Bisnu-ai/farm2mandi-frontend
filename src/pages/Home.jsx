import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";

export default function Home() {
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/register"); 
  };

  const handleLogin = () => {
    navigate("/login"); 
  };

  const handleHow = () => {
    navigate("/how"); 
  };

  return (
    <>
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-700 text-white flex flex-col justify-center items-center text-center px-6">
      <p className="mb-4 bg-green-800 px-4 py-1 rounded-full">
        🌱 Revolutionizing Agriculture Trade
      </p>

      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        From Soil to Sale,
        <br />
        <span className="text-green-300">Directly & Fairly.</span>
      </h1>

      <p className="max-w-xl text-green-100 mb-8">
        Empowering farmers by eliminating middlemen. Sell your produce
        directly to Mandi owners at the best market rates with complete transparency.
      </p>

      <div className="flex gap-4 mb-4">
        <button
          onClick={handleRegister}
          className="cursor-pointer bg-white text-emerald-800 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition"
        >
          Get Started Now →
        </button>

        <button
          onClick={handleLogin}
          className="cursor-pointer bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-emerald-700 transition"
        >
          Login
        </button>
      </div>

      <button 
        onClick={handleHow} 
        className="hover:opacity-80 cursor-pointer border border-white px-6 py-3 rounded-lg transition"
      >
        Learn How It Works
      </button>
    </div>
      
    </>
  );
}