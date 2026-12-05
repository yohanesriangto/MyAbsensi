import api from "../config/axios.config";

import type { EmployeeDashboardResponse, HrdDashboardResponse } from "../types";

export const dashboardService = {

  async getEmployeeDashboard(): Promise<EmployeeDashboardResponse> {
    const response = await api.get<EmployeeDashboardResponse>(
      "/dashboard/employee",
    );

    return response.data;
  },

  async getHrdDashboard(): Promise<HrdDashboardResponse> {
    const response = await api.get<HrdDashboardResponse>("/dashboard/hrd");

    return response.data;
  },
};
