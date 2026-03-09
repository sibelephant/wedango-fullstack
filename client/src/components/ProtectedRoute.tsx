import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { ReactNode } from "react";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoggedIn, openLoginModal } = useAuth();
  const location = useLocation();

  // Open login modal after render if not logged in (safe: updates AuthContext, not this component)
  useEffect(() => {
    if (!isLoggedIn) {
      openLoginModal(location.pathname);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
