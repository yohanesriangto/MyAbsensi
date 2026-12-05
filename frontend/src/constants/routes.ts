export const ROUTES = {
  ROOT: "/",
  LOGIN: "/login",

  EMPLOYEE: {
    DASHBOARD: "/employee/dashboard",
    CHECK_IN: "/employee/check-in",
    HISTORY: "/employee/history",
  },

  HRD: {
    DASHBOARD: "/hrd/dashboard",

    EMPLOYEES: "/hrd/employees",

    CREATE_EMPLOYEE: "/hrd/employees/create",

    EDIT_EMPLOYEE_PATTERN: "/hrd/employees/:id/edit",

    EDIT_EMPLOYEE: (id: number) => `/hrd/employees/${id}/edit`,

    ATTENDANCES: "/hrd/attendances",

    ATTENDANCE_DETAIL_PATTERN: "/hrd/attendances/:id",

    ATTENDANCE_DETAIL: (id: number) => `/hrd/attendances/${id}`,
  },

  PROFILE: "/profile",

  FORBIDDEN: "/403",

  NOT_FOUND: "*",
} as const;
