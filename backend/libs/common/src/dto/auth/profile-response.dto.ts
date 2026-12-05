import { ApiProperty } from '@nestjs/swagger';

import { UserRole } from '../../enum/user-role-enum.js';

export class EmployeeProfileDto {
  @ApiProperty({
    example: 1,
  })
  id: number;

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
    example: '081234567890',
    nullable: true,
  })
  phone: string | null;
}

export class ProfileResponseDto {
  @ApiProperty({
    example: 2,
  })
  id: number;

  @ApiProperty({
    example: 'EMP001',
  })
  employeeId: string;

  @ApiProperty({
    example: 'budi@worktrack.test',
  })
  email: string;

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
    type: () => EmployeeProfileDto,
    nullable: true,
  })
  employee: EmployeeProfileDto | null;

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
