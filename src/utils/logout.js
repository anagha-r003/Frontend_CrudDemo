import { store } from "../app/store";
import { logout } from "../features/auth/authSlice";

export const handleCommonLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("refreshToken");

  store.dispatch(logout());

  window.location.href = "/";
};
