import { ApiProperty } from '@nestjs/swagger';

export class AttendanceResponseDto {
  @ApiProperty({
    description: 'Attendance primary key',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'Employee primary key, not NIK',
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
    example: -6.225432,
  })
  latitude: number;

  @ApiProperty({
    example: 106.632145,
  })
  longitude: number;

  @ApiProperty({
    description: 'Location accuracy in meters',
    example: 15,
  })
  locationAccuracy: number;

  @ApiProperty({
    description: 'Protected attendance photo endpoint',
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
