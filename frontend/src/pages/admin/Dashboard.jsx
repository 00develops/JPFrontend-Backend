import { useEffect } from "react";
import axios from "axios";

export default function Dashboard() {
  useEffect(() => {
  const fetchAdminData = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };
  fetchAdminData();
}, []);

  return (
    <div>
      <h1>Admin Dashboard</h1>
    </div>
  );
}
