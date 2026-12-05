import { ApiProperty } from '@nestjs/swagger';

import { DashboardEmployeeDto } from './employee-dashboard-response.dto.js';

export class HrdDashboardSummaryDto {
  @ApiProperty({ example: 5, minimum: 0 })
  totalEmployees: number;

  @ApiProperty({ example: 4, minimum: 0 })
  activeEmployees: number;

  @ApiProperty({ example: 1, minimum: 0 })
  inactiveEmployees: number;

  @ApiProperty({ example: 3, minimum: 0 })
  checkedInToday: number;

  @ApiProperty({ example: 1, minimum: 0 })
  notCheckedInToday: number;

  @ApiProperty({
    description: 'Attendance percentage of active employees',
    example: 75,
    minimum: 0,
    maximum: 100,
  })
  attendanceRate: number;
}

export class AttendanceTrendDto {
  @ApiProperty({
    type: String,
    format: 'date',
    example: '2026-12-05',
  })
  date: string;

  @ApiProperty({
    example: 3,
    minimum: 0,
  })
  total: number;
}

export class DepartmentSummaryDto {
  @ApiProperty({ example: 'IT' })
  department: string;

  @ApiProperty({ example: 2, minimum: 0 })
  totalEmployees: number;

  @ApiProperty({ example: 2, minimum: 0 })
  checkedIn: number;

  @ApiProperty({ example: 0, minimum: 0 })
  notCheckedIn: number;

  @ApiProperty({
    example: 100,
    minimum: 0,
    maximum: 100,
  })
  attendanceRate: number;
}

export class HrdRecentAttendanceDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({
    type: String,
    format: 'date',
    example: '2026-12-05',
  })
  attendanceDate: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-05T01:00:00.000Z',
  })
  checkIn: Date;

  @ApiProperty({
    example: '/api/attendances/1/photo',
  })
  photoUrl: string;

  @ApiProperty({
    type: () => DashboardEmployeeDto,
  })
  employee: DashboardEmployeeDto;
}

export class HrdDashboardResponseDto {
  @ApiProperty({
    type: String,
    format: 'date',
    example: '2026-12-05',
  })
  attendanceDate: string;

  @ApiProperty({
    type: () => HrdDashboardSummaryDto,
  })
  summary: HrdDashboardSummaryDto;

  @ApiProperty({
    type: [AttendanceTrendDto],
    description: 'Attendance trend for the last seven days',
    minItems: 7,
    maxItems: 7,
  })
  attendanceTrend: AttendanceTrendDto[];

  @ApiProperty({
    type: [DepartmentSummaryDto],
    description: 'Today attendance summary by department',
  })
  departmentSummary: DepartmentSummaryDto[];

  @ApiProperty({
    type: [HrdRecentAttendanceDto],
    description: 'Latest five attendance records today',
    maxItems: 5,
  })
  recentAttendances: HrdRecentAttendanceDto[];
}
