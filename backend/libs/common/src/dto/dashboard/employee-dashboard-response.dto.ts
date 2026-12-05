import { ApiProperty } from '@nestjs/swagger';

import { DashboardAttendanceDto } from './dashboard-attendance.dto.js';

export class DashboardEmployeeDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'EMP001' })
  employeeId: string;

  @ApiProperty({ example: 'Budi Santoso' })
  fullName: string;

  @ApiProperty({ example: 'IT' })
  department: string;

  @ApiProperty({ example: 'Software Engineer' })
  position: string;
}

export class EmployeeDashboardSummaryDto {
  @ApiProperty({
    example: true,
  })
  hasCheckedIn: boolean;

  @ApiProperty({
    enum: ['CHECKED_IN', 'NOT_CHECKED_IN'],
    example: 'CHECKED_IN',
  })
  status: 'CHECKED_IN' | 'NOT_CHECKED_IN';

  @ApiProperty({
    type: String,
    format: 'date-time',
    nullable: true,
    example: '2026-12-05T01:00:00.000Z',
  })
  checkIn: Date | null;

  @ApiProperty({
    description: 'Total attendance in the current month',
    example: 5,
    minimum: 0,
  })
  monthlyAttendance: number;

  @ApiProperty({
    type: String,
    format: 'date',
    nullable: true,
    example: '2026-12-05',
  })
  lastAttendanceDate: string | null;
}

export class EmployeeDashboardResponseDto {
  @ApiProperty({
    type: () => DashboardEmployeeDto,
  })
  employee: DashboardEmployeeDto;

  @ApiProperty({
    type: String,
    format: 'date',
    example: '2026-12-05',
  })
  attendanceDate: string;

  @ApiProperty({
    type: () => EmployeeDashboardSummaryDto,
  })
  summary: EmployeeDashboardSummaryDto;

  @ApiProperty({
    type: () => DashboardAttendanceDto,
    nullable: true,
  })
  todayAttendance: DashboardAttendanceDto | null;

  @ApiProperty({
    type: [DashboardAttendanceDto],
    description: 'Latest five attendance records',
    maxItems: 5,
  })
  recentAttendances: DashboardAttendanceDto[];
}
