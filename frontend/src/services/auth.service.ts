import api from "../config/axios.config";

import type { LoginRequest, LoginResponse, UserProfile } from "../types";

export const authService = {
  async login(data: LoginRequest): Promise<LoginResponse> {
    const response = await api.post<LoginResponse>("/auth/login", data);

    return response.data;
  },

  async getProfile(): Promise<UserProfile> {
    const response = await api.get<UserProfile>("/auth/profile");

    return response.data;
  },
};
