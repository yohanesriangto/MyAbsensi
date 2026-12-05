export const UserRole = {
  HRD: "HRD",
  EMPLOYEE: "EMPLOYEE",
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginUser {
  id: number;
  employeeId: string;
  email: string;
  role: UserRole;
  fullName: string | null;
}

export interface LoginResponse {
  message: string;
  accessToken: string;
  tokenType: string;
  user: LoginUser;
}


export interface EmployeeProfile {
  id: number;
  fullName: string;
  department: string;
  position: string;
  phone: string | null;
}

export interface UserProfile {
  id: number;
  employeeId: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  employee: EmployeeProfile | null;
  createdAt: string;
  updatedAt: string;
}
