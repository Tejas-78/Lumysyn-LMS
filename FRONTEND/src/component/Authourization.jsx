import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "../redux/reducers/authReducer";

const AuthInitializer = ({ children }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  return children;
};

export default AuthInitializer;