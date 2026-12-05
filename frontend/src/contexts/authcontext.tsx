import { useState, useEffect, useCallback, useMemo, useRef } from "react";

import type { ReactNode } from "react";

import { AuthContext } from "./auth.context";

import type { AuthContextType } from "./auth.context";

import type { LoginRequest, UserProfile } from "../types/auth.types";

import { UserRole } from "../types/auth.types";

import { authService } from "../services/auth.service";

import { tokenStorage } from "../utils/storage.utils";

import { getErrorStatus } from "../utils/error.utils";

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {

  const [user, setUser] = useState<UserProfile | null>(null);

  const [isInitializing, setIsInitializing] = useState(true);

  const [isLoading, setIsLoading] = useState(false);

  const sessionVersion = useRef(0);

  const logout = useCallback(() => {
    sessionVersion.current += 1;

    tokenStorage.clear();

    setUser(null);
    setIsLoading(false);
    setIsInitializing(false);
  }, []);


  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);

    return () => {
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
    };
  }, [logout]);

  useEffect(() => {
    let cancelled = false;

    const version = sessionVersion.current;

    const restoreSession = async () => {
      const token = tokenStorage.getToken();

      if (!token) {
        setIsInitializing(false);
        return;
      }

      try {
        const profile = await authService.getProfile();

        if (
          !cancelled &&
          version === sessionVersion.current &&
          token === tokenStorage.getToken()
        ) {
          setUser(profile);
        }
      } catch (error) {
        if (!cancelled && version === sessionVersion.current) {
          const status = getErrorStatus(error);

          if (status === 401 || status === 403) {
            logout();
          } else {
            setUser(null);

            console.error("Failed to restore session:", error);
          }
        }
      } finally {
        if (!cancelled && version === sessionVersion.current) {
          setIsInitializing(false);
        }
      }
    };

    void restoreSession();

    return () => {
      cancelled = true;
    };
  }, [logout]);

  const login = useCallback(
    async (data: LoginRequest): Promise<UserProfile> => {
      const version = ++sessionVersion.current;

      setIsLoading(true);
      setUser(null);

      tokenStorage.clear();

      try {
        const response = await authService.login(data);

        if (version !== sessionVersion.current) {
          throw new Error("Login session was cancelled.");
        }

        tokenStorage.setToken(response.accessToken);

        const profile = await authService.getProfile();

        if (version !== sessionVersion.current) {
          throw new Error("Login session was cancelled.");
        }

        setUser(profile);

        return profile;
      } catch (error) {
        if (version === sessionVersion.current) {
          tokenStorage.clear();
          setUser(null);
        }

        throw error;
      } finally {
        if (version === sessionVersion.current) {
          setIsLoading(false);
          setIsInitializing(false);
        }
      }
    },
    [],
  );

  const refreshProfile = useCallback(async (): Promise<UserProfile> => {
    const token = tokenStorage.getToken();

    const version = sessionVersion.current;

    if (!token) {
      logout();

      throw new Error("No active authentication session.");
    }

    const profile = await authService.getProfile();

    if (
      version !== sessionVersion.current ||
      token !== tokenStorage.getToken()
    ) {
      throw new Error("Authentication session has changed.");
    }

    setUser(profile);

    return profile;
  }, [logout]);

  const value = useMemo<AuthContextType>(
    () => ({
      user,

      isAuthenticated: user !== null,

      isInitializing,

      isLoading,

      isHrd: user?.role === UserRole.HRD,

      isEmployee: user?.role === UserRole.EMPLOYEE,

      login,

      logout,

      refreshProfile,
    }),
    [user, isInitializing, isLoading, login, logout, refreshProfile],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
