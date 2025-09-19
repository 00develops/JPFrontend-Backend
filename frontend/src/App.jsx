import { BrowserRouter as Router } from "react-router-dom";
import FrontendRoutes from "./routes/FrontendRoutes";
import AdminRoutes from "./routes/AdminRoutes";
import UserRoutes from "./routes/UserRoutes";

function App() {
  return (
    <Router>
      <AdminRoutes />
      <UserRoutes />
      <FrontendRoutes />
    </Router>
  );
}

export default App;
