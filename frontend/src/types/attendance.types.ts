import type {
  PaginationQuery,
  PaginatedResponse,
  DetailResponse,
  ActionResponse,
} from "./api.types";
export const AttendanceStatus = {
  CHECKED_IN: "CHECKED_IN",
  NOT_CHECKED_IN: "NOT_CHECKED_IN",
} as const;

export type AttendanceStatus =
  (typeof AttendanceStatus)[keyof typeof AttendanceStatus];

export interface Attendance {
  id: number;
  employeeId: number;
  attendanceDate: string;
  checkIn: string;
  latitude: number;
  longitude: number;
  locationAccuracy: number;
  photoUrl: string;
  createdAt: string;
  updatedAt: string;
}


export interface AttendanceEmployee {
  id: number;
  userId: number;
  employeeId: string;
  fullName: string;
  email: string;
  department: string;
  position: string;
  isActive: boolean;
}


export interface AttendanceWithEmployee extends Attendance {
  employee: AttendanceEmployee;
}

export interface CreateAttendanceRequest {
  photo: File;
  latitude: number;
  longitude: number;
  locationAccuracy: number;
}


export interface TodayAttendanceResponse {
  attendanceDate: string;
  hasCheckedIn: boolean;
  status: AttendanceStatus;
  data: Attendance | null;
}

export interface MyAttendanceQuery extends PaginationQuery {
  startDate?: string;
  endDate?: string;
}


export interface AttendanceQuery extends MyAttendanceQuery {
  search?: string;
  department?: string;
  employeeId?: string;
}


export type CreateAttendanceResponse = ActionResponse<Attendance>;

export type MyAttendanceListResponse = PaginatedResponse<Attendance>;

export type AttendanceListResponse = PaginatedResponse<AttendanceWithEmployee>;

export type AttendanceDetailResponse = DetailResponse<AttendanceWithEmployee>;


export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy: number;
}
