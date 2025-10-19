import { createBrowserRouter, Navigate } from "react-router-dom";
import { BaseLayout } from "@/components/layout/BaseLayout";
import React, { lazy, Suspense } from "react";

const LoginPage = lazy(() => import("@/features/auth/pages/LoginPage"));
const SignupPage = lazy(() => import("@/features/auth/pages/SignupPage"));
const DashboardPage = lazy(() => import("@/features/dashboard/pages/DashboardPage"));
const SettingsPage = lazy(() => import("@/features/settings/pages/SettingsPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));
const ProtectedRoute = lazy(() => import("@/features/auth/components/ProtectedRoute"));

const Fallback = <div className="p-6">Loading…</div>;

export const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      {
        path: "dashboard",
        element: (
          <Suspense fallback={Fallback}>
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          </Suspense>
        ),
      },
      {
        path: "settings",
        element: (
          <Suspense fallback={Fallback}>
            <ProtectedRoute>
              <SettingsPage />
            </ProtectedRoute>
          </Suspense>
        ),
      },
    ],
  },
  { path: "/login", element: <Suspense fallback={Fallback}><LoginPage /></Suspense> },
  { path: "/signup", element: <Suspense fallback={Fallback}><SignupPage /></Suspense> },
  { path: "*", element: <Suspense fallback={Fallback}><NotFoundPage /></Suspense> },
]);
