import type { AttendanceStatus } from "./attendance.types";

export interface DashboardEmployee {
  id: number;
  employeeId: string;
  fullName: string;
  department: string;
  position: string;
}


export interface DashboardAttendance {
  id: number;
  employeeId: number;
  attendanceDate: string;
  checkIn: string;
  photoUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeDashboardSummary {
  hasCheckedIn: boolean;
  status: AttendanceStatus;
  checkIn: string | null;
  monthlyAttendance: number;
  lastAttendanceDate: string | null;
}

export interface EmployeeDashboardResponse {
  employee: DashboardEmployee;
  attendanceDate: string;
  summary: EmployeeDashboardSummary;
  todayAttendance: DashboardAttendance | null;
  recentAttendances: DashboardAttendance[];
}

export interface HrdDashboardSummary {
  totalEmployees: number;
  activeEmployees: number;
  inactiveEmployees: number;
  checkedInToday: number;
  notCheckedInToday: number;
  attendanceRate: number;
}

export interface AttendanceTrend {
  date: string;
  total: number;
}

export interface DepartmentSummary {
  department: string;
  totalEmployees: number;
  checkedIn: number;
  notCheckedIn: number;
  attendanceRate: number;
}

export interface HrdRecentAttendance {
  id: number;
  attendanceDate: string;
  checkIn: string;
  photoUrl: string;
  employee: DashboardEmployee;
}

export interface HrdDashboardResponse {
  attendanceDate: string;
  summary: HrdDashboardSummary;
  attendanceTrend: AttendanceTrend[];
  departmentSummary: DepartmentSummary[];
  recentAttendances: HrdRecentAttendance[];
}
