import { Controller } from '@nestjs/common';

import { MessagePattern, Payload } from '@nestjs/microservices';

import type {
  CreateAttendancePayload,
  QueryMyAttendanceDto,
  QueryAttendanceDto,
  GetAttendancePhotoPayload,
} from '@app/common';

import { AttendanceServiceService } from './attendance-service.service.js';

import { DashboardService } from './services/dashboard.service.js';

@Controller()
export class AttendanceServiceController {
  constructor(
    private readonly attendanceService: AttendanceServiceService,

    private readonly dashboardService: DashboardService,
  ) {}

  @MessagePattern({
    cmd: 'attendance_health',
  })
  getHealth() {
    return this.attendanceService.getHealth();
  }

  @MessagePattern({
    cmd: 'dashboard_employee',
  })
  getEmployeeDashboard(
    @Payload()
    payload: {
      userId: number;
    },
  ) {
    return this.dashboardService.getEmployeeDashboard(payload.userId);
  }

  @MessagePattern({
    cmd: 'attendance_create',
  })
  createAttendance(
    @Payload()
    payload: CreateAttendancePayload,
  ) {
    return this.attendanceService.createAttendance(payload);
  }

  @MessagePattern({
    cmd: 'attendance_today',
  })
  getTodayAttendance(
    @Payload()
    payload: {
      userId: number;
    },
  ) {
    return this.attendanceService.getTodayAttendance(payload.userId);
  }

  @MessagePattern({
    cmd: 'attendance_find_my_history',
  })
  findMyHistory(
    @Payload()
    payload: {
      userId: number;
      query: QueryMyAttendanceDto;
    },
  ) {
    return this.attendanceService.findMyHistory(payload.userId, payload.query);
  }

  @MessagePattern({
    cmd: 'attendance_find_all',
  })
  findAll(
    @Payload()
    query: QueryAttendanceDto,
  ) {
    return this.attendanceService.findAll(query);
  }

  @MessagePattern({
    cmd: 'attendance_find_one',
  })
  findOne(
    @Payload()
    payload: {
      id: number;
    },
  ) {
    return this.attendanceService.findOne(payload.id);
  }

  @MessagePattern({
    cmd: 'attendance_get_photo',
  })
  getAttendancePhoto(
    @Payload()
    payload: GetAttendancePhotoPayload,
  ) {
    return this.attendanceService.getAttendancePhoto(payload);
  }

  @MessagePattern({
    cmd: 'dashboard_hrd',
  })
  getHrdDashboard(
    @Payload()
    payload: {
      userId: number;
    },
  ) {
    return this.dashboardService.getHrdDashboard(payload.userId);
  }
}
