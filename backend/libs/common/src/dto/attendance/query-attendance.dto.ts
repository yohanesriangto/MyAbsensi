import { IsOptional, IsString, MaxLength } from 'class-validator';

import { ApiPropertyOptional } from '@nestjs/swagger';

import { QueryMyAttendanceDto } from './query-my-attendance.dto.js';

export class QueryAttendanceDto extends QueryMyAttendanceDto {
  @ApiPropertyOptional({
    description: 'Search by employee name, NIK, or email',
    example: 'Budi',
    maxLength: 150,
  })
  @IsOptional()
  @IsString()
  @MaxLength(150)
  search?: string;

  @ApiPropertyOptional({
    description: 'Filter by employee department',
    example: 'IT',
    maxLength: 100,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  department?: string;

  @ApiPropertyOptional({
    description: 'Filter by employee ID (NIK)',
    example: 'EMP001',
    maxLength: 30,
  })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  employeeId?: string;
}
