import api from "../config/axios.config";

import type {
  CreateAttendanceRequest,
  CreateAttendanceResponse,
  TodayAttendanceResponse,
  MyAttendanceQuery,
  MyAttendanceListResponse,
  AttendanceQuery,
  AttendanceListResponse,
  AttendanceDetailResponse,
} from "../types";

export const attendanceService = {

  async createAttendance(
    data: CreateAttendanceRequest,
  ): Promise<CreateAttendanceResponse> {
    const formData = new FormData();

    formData.append("photo", data.photo);

    formData.append("latitude", String(data.latitude));

    formData.append("longitude", String(data.longitude));

    formData.append("locationAccuracy", String(data.locationAccuracy));

    const response = await api.post<CreateAttendanceResponse>(
      "/attendances",
      formData,
      {
        timeout: 30000,
      },
    );

    return response.data;
  },

  async getTodayAttendance(): Promise<TodayAttendanceResponse> {
    const response =
      await api.get<TodayAttendanceResponse>("/attendances/today");

    return response.data;
  },

  async getMyAttendances(
    params: MyAttendanceQuery = {},
  ): Promise<MyAttendanceListResponse> {
    const response = await api.get<MyAttendanceListResponse>(
      "/attendances/me",
      { params },
    );

    return response.data;
  },
  async getAttendances(
    params: AttendanceQuery = {},
  ): Promise<AttendanceListResponse> {
    const response = await api.get<AttendanceListResponse>("/attendances", {
      params,
    });

    return response.data;
  },

  async getAttendanceById(id: number): Promise<AttendanceDetailResponse> {
    const response = await api.get<AttendanceDetailResponse>(
      `/attendances/${id}`,
    );

    return response.data;
  },

  async getAttendancePhoto(id: number, signal?: AbortSignal): Promise<Blob> {
    const response = await api.get<Blob>(`/attendances/${id}/photo`, {
      responseType: "blob",
      timeout: 30000,
      signal,
    });

    return response.data;
  },
};
