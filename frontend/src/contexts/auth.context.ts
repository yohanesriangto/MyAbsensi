import { createContext } from "react";

import type { LoginRequest, UserProfile } from "../types/auth.types";

export interface AuthContextType {
  user: UserProfile | null;

  isAuthenticated: boolean;
  isInitializing: boolean;
  isLoading: boolean;

  isHrd: boolean;
  isEmployee: boolean;

  login: (data: LoginRequest) => Promise<UserProfile>;

  logout: () => void;

  refreshProfile: () => Promise<UserProfile>;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
