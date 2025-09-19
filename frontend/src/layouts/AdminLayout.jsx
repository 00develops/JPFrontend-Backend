import { Link, Outlet, useNavigate } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT
    navigate("/login", { replace: true }); // redirect to login
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <aside style={{ width: "250px", background: "#1f2937", color: "#fff", padding: "1rem" }}>
        <h2>Admin Panel</h2>
        <nav>
          <ul>
            <li><Link to="/admin/dashboard" style={{ color: "#fff" }}>Dashboard</Link></li>
            <li><Link to="/admin/users" style={{ color: "#fff" }}>Users</Link></li>
            <li><Link to="/admin/settings" style={{ color: "#fff" }}>Settings</Link></li>
            <li>
              <button 
                onClick={handleLogout} 
                style={{ color: "#fff", background: "none", border: "none", cursor: "pointer", padding: 0, marginTop: "10px" }}
              >
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "1rem", background: "#f9fafb" }}>
        <Outlet />
      </main>
    </div>
  );
}
