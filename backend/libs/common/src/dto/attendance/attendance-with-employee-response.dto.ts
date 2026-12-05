import { ApiProperty } from '@nestjs/swagger';

import { AttendanceResponseDto } from './attendance-response.dto.js';

export class AttendanceEmployeeDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 2 })
  userId: number;

  @ApiProperty({ example: 'EMP001' })
  employeeId: string;

  @ApiProperty({ example: 'Budi Santoso' })
  fullName: string;

  @ApiProperty({ example: 'budi@worktrack.test' })
  email: string;

  @ApiProperty({ example: 'IT' })
  department: string;

  @ApiProperty({ example: 'Software Engineer' })
  position: string;

  @ApiProperty({ example: true })
  isActive: boolean;
}

export class AttendanceWithEmployeeResponseDto extends AttendanceResponseDto {
  @ApiProperty({
    type: () => AttendanceEmployeeDto,
  })
  employee: AttendanceEmployeeDto;
}
