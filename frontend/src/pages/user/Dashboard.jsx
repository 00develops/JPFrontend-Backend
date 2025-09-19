import React, { useEffect } from "react";
import axios from "axios";  

export default function Dashboard() {
    useEffect(() => {
  const fetchUserData = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await axios.get("http://localhost:5000/api/user/dashboard", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };
  fetchUserData();
}, []);

  return (
    <div>
      <h1>User Dashboard</h1>
    </div>
  );
}
