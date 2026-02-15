import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Footer from "../components/Footer";


export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem("user");
    const token = localStorage.getItem("token");

    if (!token) {
      // Not logged in, redirect to home
      navigate("/");
      return;
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-700 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-900 to-green-700">
      {/* Header */}
      <header className="bg-green-800 shadow-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-black text-white tracking-wider">
            🌾 <span className="text-yellow-300">Farm</span>
            <span className="text-white">2</span>
            <span className="text-orange-400">Mandi</span>
          </h1>
          <p className="text-xs text-green-200 tracking-wide">
            Direct from Farmer to Market
          </p>
          </div>
         

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="bg-white rounded-xl shadow-xl p-8 mb-8">
          <h2 className="text-3xl font-bold text-green-900 mb-4">
            Welcome, {user.name}! 👋
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Username</p>
              <p className="text-lg font-semibold text-green-900">
                {user.email}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Mobile</p>
              <p className="text-lg font-semibold text-green-900">
                {user.phone}
              </p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm">Role</p>
              <p className="text-lg font-semibold text-green-900">
                {user.role === "FARMER" ? "🌾 Farmer" : "🏪 Mandi Owner"}
              </p>
            </div>
          </div>
        </div>

        {user.role === "FARMER" ? <FarmerDashboard /> : <MandiDashboard />}
      </div>
    </div>
  );
}

function FarmerDashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-green-900 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition">
            📦 List Your Produce
          </button>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition">
            💰 View Market Prices
          </button>
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition">
            📊 Your Listings
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-green-900 mb-4">Your Stats</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span className="text-gray-700">Active Listings</span>
            <span className="text-2xl font-bold text-green-600">0</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span className="text-gray-700">Total Sales</span>
            <span className="text-2xl font-bold text-blue-600">₹0</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <span className="text-gray-700">Pending Orders</span>
            <span className="text-2xl font-bold text-purple-600">0</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
        <h3 className="text-xl font-bold text-green-900 mb-4">
          Recent Activity
        </h3>
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">No recent activity</p>
          <p className="text-sm mt-2">Start by listing your produce!</p>
        </div>
      </div>

    </div>
  );
}

function MandiDashboard() {
  return (
    <>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-green-900 mb-4">Quick Actions</h3>
        <div className="space-y-3">
          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition">
            🔍 Browse Produce
          </button>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition">
            📋 Active Orders
          </button>
          <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg transition">
            📊 Your Purchases
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-green-900 mb-4">Your Stats</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
            <span className="text-gray-700">Active Purchases</span>
            <span className="text-2xl font-bold text-green-600">0</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
            <span className="text-gray-700">Total Spent</span>
            <span className="text-2xl font-bold text-blue-600">₹0</span>
          </div>
          <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
            <span className="text-gray-700">Pending Deliveries</span>
            <span className="text-2xl font-bold text-purple-600">0</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 md:col-span-2">
        <h3 className="text-xl font-bold text-green-900 mb-4">
          Available Produce
        </h3>
        <div className="text-center py-8 text-gray-500">
          <p className="text-lg">No produce available</p>
          <p className="text-sm mt-2">Check back soon for fresh listings!</p>
        </div>
      </div>
    </div>
     
      </>
  );
}
