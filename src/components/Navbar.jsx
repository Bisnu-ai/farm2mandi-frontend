export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <div className="text-2xl font-bold text-primary flex items-center gap-2">
        🌱 FarmConnect
      </div>
      <button className="bg-primary text-white px-5 py-2 rounded-lg">
        Login / Register
      </button>
    </nav>
  );
}
