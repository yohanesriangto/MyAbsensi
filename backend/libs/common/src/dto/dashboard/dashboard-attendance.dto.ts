import { ApiProperty } from '@nestjs/swagger';

export class DashboardAttendanceDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({
    description: 'Employee primary key',
    example: 1,
  })
  employeeId: number;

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
    type: String,
    format: 'date-time',
    example: '2026-12-05T01:00:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-05T01:00:00.000Z',
  })
  updatedAt: Date;
}
