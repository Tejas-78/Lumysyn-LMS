import api from "../../services/api";

const register = async (userData) => {
  const response = await api.post("/user/signup", userData);

  return response.data;
};

const login = async (userData) => {
  const response = await api.post("/user/signin", userData);

  return response.data;
};

const getCurrentUser = async () => {
  const response = await api.get("/user/me");

  return response.data;
};

const logout = async () => {
  const response = await api.post("/user/logout");

  return response.data;
};

const authService = {
  register,
  login,
  getCurrentUser,
  logout,
};

export default authService;