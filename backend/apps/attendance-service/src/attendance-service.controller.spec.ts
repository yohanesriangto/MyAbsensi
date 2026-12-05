import { Controller } from '@nestjs/common';

import { MessagePattern, Payload } from '@nestjs/microservices';

import type {
  CreateAttendancePayload,
  QueryMyAttendanceDto,
} from '@app/common';

import { AttendanceServiceService } from './attendance-service.service.js';

@Controller()
export class AttendanceServiceController {
  constructor(private readonly attendanceService: AttendanceServiceService) {}

  @MessagePattern({
    cmd: 'attendance_health',
  })
  getHealth() {
    return this.attendanceService.getHealth();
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

  
}
