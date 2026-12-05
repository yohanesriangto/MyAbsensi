import type { UserRole } from '../enum/user-role-enum.js';

export interface JwtPayload {
  sub: number;
  employeeId: string;
  role: UserRole;
  iat?: number;
  exp?: number;
}
