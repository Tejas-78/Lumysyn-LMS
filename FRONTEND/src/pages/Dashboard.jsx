import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logoutUser } from "../redux/reducers/authReducer";

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector(
    (state) => state.auth
  );

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow px-6 py-4 flex justify-between">
        <h1 className="text-xl font-bold">
          Lumysyn
        </h1>

        <button
          onClick={handleLogout}
          className="bg-black text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        <h2 className="text-3xl font-bold">
          Welcome, {user?.fullName} 👋
        </h2>

        <div className="mt-6 bg-white p-6 rounded-xl shadow">
          <p>
            <strong>Email:</strong> {user?.email}
          </p>

          <p className="mt-2">
            <strong>Role:</strong> {user?.role}
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;