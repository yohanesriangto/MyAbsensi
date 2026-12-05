import { useCallback, useEffect, useRef, useState } from "react";

import { dashboardService } from "../services/dashboard.service";

import type { EmployeeDashboardResponse } from "../types/dashboard.types";

export function useEmployeeDashboard() {
  const [data, setData] = useState<EmployeeDashboardResponse | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const requestId = useRef(0);

  const fetchDashboard = useCallback(async () => {
    const currentRequest = ++requestId.current;

    setIsLoading(true);
    setError(null);

    try {
      const response = await dashboardService.getEmployeeDashboard();

      if (currentRequest !== requestId.current) {
        return;
      }

      setData(response);
    } catch {
      if (currentRequest !== requestId.current) {
        return;
      }

      setError("Gagal memuat data dashboard. Silakan coba lagi.");
    } finally {
      if (currentRequest === requestId.current) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchDashboard();

    return () => {
      requestId.current += 1;
    };
  }, [fetchDashboard]);

  return {
    data,
    isLoading,
    error,
    refetch: fetchDashboard,
  };
}
