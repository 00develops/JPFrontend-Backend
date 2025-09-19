import { Routes, Route } from "react-router-dom";
import FrontendLayout from "../layouts/FrontendLayout";
import Home from "../pages/frontend/Home";
import About from "../pages/frontend/About";
import Login from "../pages/frontend/Log-in";

export default function FrontendRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<FrontendLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
      </Route>
    </Routes>
  );
}
