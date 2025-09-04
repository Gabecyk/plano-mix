// import ListBaseTrainings from 'pages/trainings/list/base';
import appRoutes from "@/common/routes";
import LoginPage from "@/pages/base/login";
import ShoppingDashboardPage from "@/pages/base/shoppingDashboard";
import { createRoutesFromElements, RouterProvider } from "react-router";
import { createBrowserRouter, Route } from "react-router-dom";
import ProtectedRoute from "./protectedRoute";
import ResetPasswordPage from "@/pages/base/ResetPasswordPage";
// import { ModalProvider } from 'common/contexts/modal';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route
        path="/*"
        element={<LoginPage />}
        // lazy={async () => import("pages/base/index")}
        // errorElement={<InternalErrorBoundary />}
      />
      <Route
        path={appRoutes.base.shoppingDashboard.path}
        element={
          <ProtectedRoute>
            <ShoppingDashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path={appRoutes.base.resetPassword.path}
        element={<ResetPasswordPage />}
      />
    </Route>
  )
);

export default function RouteSetup() {
  return <RouterProvider router={router} />;
}
