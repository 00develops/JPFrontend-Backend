import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function FrontendLayout() {
  return (
    <div className="d-grid mx-auto" >
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="d-flex justify-content-center align-items-center" >
        <p>© 2025 My Website</p>
      </footer>
    </div>
  );
}
