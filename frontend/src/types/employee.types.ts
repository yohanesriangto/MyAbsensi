import type { UserRole } from "./auth.types";

import type {
  PaginationQuery,
  PaginatedResponse,
  DetailResponse,
  ActionResponse,
} from "./api.types";

export interface Employee {
  id: number;
  userId: number;
  employeeId: string;
  email: string;
  fullName: string;
  department: string;
  position: string;
  phone: string | null;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateEmployeeRequest {
  employeeId: string;
  email: string;
  password: string;
  fullName: string;
  department: string;
  position: string;
  phone?: string | null;
}

export interface UpdateEmployeeRequest {
  email?: string;
  password?: string;
  fullName?: string;
  department?: string;
  position?: string;
  phone?: string | null;
  isActive?: boolean;
}

export interface EmployeeQuery extends PaginationQuery {
  search?: string;
  department?: string;
  isActive?: boolean;
}

export type EmployeeListResponse = PaginatedResponse<Employee>;

export type EmployeeDetailResponse = DetailResponse<Employee>;

export type CreateEmployeeResponse = ActionResponse<Employee>;

export type UpdateEmployeeResponse = ActionResponse<Employee>;

export type DeactivateEmployeeResponse = ActionResponse<Employee>;
