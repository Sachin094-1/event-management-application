import { useNavigate } from "react-router-dom";

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      <h1 className="font-bold text-xl">Event Manager</h1>
      <div className="space-x-4">
        <button onClick={() => navigate("/events")}>Events</button>
        {user?.role === "admin" && (
          <button onClick={() => navigate("/manage")}>Manage</button>
        )}
        {user ? (
          <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded-lg">
            Logout
          </button>
        ) : (
          <button onClick={() => navigate("/login")} className="bg-blue-500 px-3 py-1 rounded-lg">
            Login
          </button>
        )}
      </div>
    </nav>
  );
}
