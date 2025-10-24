import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import { fetchGames } from "../lib/fetchers";
import AppLayout from "../layouts/AppLayout";
import ProtectedRoute from "../components/router/ProtectedRoute";
import InlineLoader from "../components/shared/InlineLoader";

const HomePage = lazy(() => import("../pages/HomePage"));
const AboutPage = lazy(() => import("../pages/AboutPage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const ResetPasswordPage = lazy(() => import("../pages/ResetPasswordPage"));
const ProfilePage = lazy(() => import("../pages/ProfilePage"));
const UpdateProfilePage = lazy(() => import("../pages/UpdateProfilePage"));
const GamePage = lazy(() => import("../pages/GamePage"));
const NotFoundPage = lazy(() => import("../pages/NotFoundPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <HomePage />
          </Suspense>
        ),
      },
      {
        path: "about",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <AboutPage />
          </Suspense>
        ),
      },
      {
        path: "login",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <LoginPage />
          </Suspense>
        ),
      },
      {
        path: "register",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <RegisterPage />
          </Suspense>
        ),
      },
      {
        path: "reset-password",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <ResetPasswordPage />
          </Suspense>
        ),
      },
      {
        path: "profile",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          </Suspense>
        ),
      },
      {
        path: "update-profile",
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <ProtectedRoute>
              <UpdateProfilePage />
            </ProtectedRoute>
          </Suspense>
        ),
      },
      {
        path: "game/:id",
        loader: () => fetchGames(),
        hydrateFallbackElement: <InlineLoader />,
        element: (
          <Suspense fallback={<InlineLoader size="xl" />}>
            <ProtectedRoute>
              <GamePage />
            </ProtectedRoute>
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/*",
    element: (
      <Suspense fallback={<InlineLoader size="xl" />}>
        <NotFoundPage />
      </Suspense>
    ),
  },
]);

const AppRouter = () => {
  return <RouterProvider router={router} />;
};

export default AppRouter;
