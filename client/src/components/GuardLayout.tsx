import { Navigate, Outlet } from "react-router-dom";

const GuardLayout = () => {
  const item = localStorage.getItem("user");
  const user = item ? JSON.parse(item) : null;

  if (!user?.token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default GuardLayout;
