import api from "../config/axios.config";

import type {
  EmployeeQuery,
  EmployeeListResponse,
  EmployeeDetailResponse,
  CreateEmployeeRequest,
  CreateEmployeeResponse,
  UpdateEmployeeRequest,
  UpdateEmployeeResponse,
  DeactivateEmployeeResponse,
} from "../types";

export const employeeService = {

  async getEmployees(
    params: EmployeeQuery = {},
  ): Promise<EmployeeListResponse> {
    const response = await api.get<EmployeeListResponse>("/employees", {
      params,
    });

    return response.data;
  },

  async getEmployeeById(id: number): Promise<EmployeeDetailResponse> {
    const response = await api.get<EmployeeDetailResponse>(`/employees/${id}`);

    return response.data;
  },

  async createEmployee(
    data: CreateEmployeeRequest,
  ): Promise<CreateEmployeeResponse> {
    const response = await api.post<CreateEmployeeResponse>("/employees", data);

    return response.data;
  },

  async updateEmployee(
    id: number,
    data: UpdateEmployeeRequest,
  ): Promise<UpdateEmployeeResponse> {
    const response = await api.patch<UpdateEmployeeResponse>(
      `/employees/${id}`,
      data,
    );

    return response.data;
  },

  async deactivateEmployee(id: number): Promise<DeactivateEmployeeResponse> {
    const response = await api.delete<DeactivateEmployeeResponse>(
      `/employees/${id}`,
    );

    return response.data;
  },

  async reactivateEmployee(id: number): Promise<UpdateEmployeeResponse> {
    const response = await api.patch<UpdateEmployeeResponse>(
      `/employees/${id}`,
      {
        isActive: true,
      },
    );

    return response.data;
  },
};
