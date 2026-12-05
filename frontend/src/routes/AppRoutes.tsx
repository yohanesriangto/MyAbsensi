import { Routes, Route } from "react-router-dom";
import HrdDashboardPage from "../pages/hrd/HrdDashboardPage";
import { ROUTES } from "../constants/routes";
import { UserRole } from "../types/auth.types";
import AttendanceHistoryPage from "../pages/employee/AttendanceHistoryPage";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import RootRedirect from "./RootRedirect";
import CheckInPage from "../pages/employee/CheckInPage";
import LoginPage from "../pages/auth/LoginPage";
import ForbiddenPage from "../pages/errors/ForbiddenPage";
import NotFoundPage from "../pages/errors/NotFoundPage";
import EmployeeDashboardPage from "../pages/employee/EmployeeDashboardPage";
import DashboardLayout from "../layouts/DashboardLayout";
import EmployeeListPage from "../pages/hrd/EmployeeListPage";
import CreateEmployeePage from "../pages/hrd/CreateEmployeePage";
import EditEmployeePage from "../pages/hrd/EditEmployeePage";
import AttendanceMonitoringPage from "../pages/hrd/AttendanceMonitoringPage";
import AttendanceDetailPage from "../pages/hrd/AttendanceDetailPage";
import ProfilePage from "../pages/shared/ProfilePage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.ROOT} element={<RootRedirect />} />
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route
            element={<ProtectedRoute allowedRoles={[UserRole.EMPLOYEE]} />}
          >
            <Route
              path={ROUTES.EMPLOYEE.DASHBOARD}
              element={<EmployeeDashboardPage />}
            />

            <Route path={ROUTES.EMPLOYEE.CHECK_IN} element={<CheckInPage />} />

            <Route
              path={ROUTES.EMPLOYEE.HISTORY}
              element={<AttendanceHistoryPage />}
            />
          </Route>

          <Route element={<ProtectedRoute allowedRoles={[UserRole.HRD]} />}>
            <Route path={ROUTES.HRD.DASHBOARD} element={<HrdDashboardPage />} />

            <Route path={ROUTES.HRD.EMPLOYEES} element={<EmployeeListPage />} />

            <Route
              path={ROUTES.HRD.CREATE_EMPLOYEE}
              element={<CreateEmployeePage />}
            />

            <Route
              path={ROUTES.HRD.EDIT_EMPLOYEE_PATTERN}
              element={<EditEmployeePage />}
            />

            <Route
              path={ROUTES.HRD.ATTENDANCES}
              element={<AttendanceMonitoringPage />}
            />

            <Route
              path={ROUTES.HRD.ATTENDANCE_DETAIL_PATTERN}
              element={<AttendanceDetailPage />}
            />
          </Route>

          <Route path={ROUTES.PROFILE} element={<ProfilePage />} />
        </Route>

        <Route path={ROUTES.FORBIDDEN} element={<ForbiddenPage />} />
      </Route>

      <Route path={ROUTES.NOT_FOUND} element={<NotFoundPage />} />
    </Routes>
  );
}
