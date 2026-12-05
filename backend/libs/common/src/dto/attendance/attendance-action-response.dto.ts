import { ApiProperty } from '@nestjs/swagger';

import { AttendanceResponseDto } from './attendance-response.dto.js';

import { AttendanceWithEmployeeResponseDto } from './attendance-with-employee-response.dto.js';

export class CreateAttendanceResponseDto {
  @ApiProperty({
    example: 'Attendance created successfully',
  })
  message: string;

  @ApiProperty({
    type: () => AttendanceResponseDto,
  })
  data: AttendanceResponseDto;
}

export class TodayAttendanceResponseDto {
  @ApiProperty({
    type: String,
    format: 'date',
    example: '2026-12-05',
  })
  attendanceDate: string;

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
    type: () => AttendanceResponseDto,
    nullable: true,
  })
  data: AttendanceResponseDto | null;
}

export class AttendanceDetailResponseDto {
  @ApiProperty({
    type: () => AttendanceWithEmployeeResponseDto,
  })
  data: AttendanceWithEmployeeResponseDto;
}
