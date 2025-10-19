import { Navigate, useLocation } from "react-router-dom";
import { useAuthSession } from "@/features/auth/hooks/useAuthSession";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { session, isLoading } = useAuthSession();
  const location = useLocation();

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (!session) return <Navigate to="/login" replace state={{ from: location }} />;

  return <>{children}</>;
}
