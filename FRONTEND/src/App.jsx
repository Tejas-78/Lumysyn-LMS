import { Navigate, Route, Routes } from "react-router-dom";

import Login from "./pages/signin";
import Register from "./pages/signup";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./component/protectedRoute";

const App = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" replace />}
      />

      <Route path="/login" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
      </Route>
    </Routes>
  );
};

export default App;