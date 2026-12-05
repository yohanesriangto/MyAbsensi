import { ApiProperty } from '@nestjs/swagger';

import { UserRole } from '../../enum/user-role-enum.js';

export class EmployeeResponseDto {
  @ApiProperty({
    description: 'Employee primary key',
    example: 1,
  })
  id: number;

  @ApiProperty({
    description: 'User primary key',
    example: 2,
  })
  userId: number;

  @ApiProperty({
    description: 'Employee ID (NIK)',
    example: 'EMP001',
  })
  employeeId: string;

  @ApiProperty({
    example: 'budi@worktrack.test',
  })
  email: string;

  @ApiProperty({
    example: 'Budi Santoso',
  })
  fullName: string;

  @ApiProperty({
    example: 'IT',
  })
  department: string;

  @ApiProperty({
    example: 'Software Engineer',
  })
  position: string;

  @ApiProperty({
    type: String,
    nullable: true,
    example: '081234567890',
  })
  phone: string | null;

  @ApiProperty({
    enum: UserRole,
    example: UserRole.EMPLOYEE,
  })
  role: UserRole;

  @ApiProperty({
    example: true,
  })
  isActive: boolean;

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
