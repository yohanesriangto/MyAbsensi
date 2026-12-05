import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsOptional,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateEmployeeDto {
  @ApiProperty({
    description: 'Employee ID (NIK)',
    example: 'EMP005',
    maxLength: 30,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  @Matches(/^[a-zA-Z0-9_-]+$/)
  employeeId: string;

  @ApiProperty({
    description: 'Employee email address',
    example: 'rudi@worktrack.test',
    format: 'email',
    maxLength: 150,
  })
  @IsEmail()
  @MaxLength(150)
  email: string;

  @ApiProperty({
    description: 'Initial employee password',
    example: 'DemoPassword123!',
    minLength: 8,
    maxLength: 72,
    format: 'password',
    writeOnly: true,
  })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;

  @ApiProperty({
    description: 'Employee full name',
    example: 'Rudi Hartono',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  fullName: string;

  @ApiProperty({
    description: 'Employee department',
    example: 'IT',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  department: string;

  @ApiProperty({
    description: 'Employee job position',
    example: 'Backend Developer',
    maxLength: 100,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  position: string;

  @ApiPropertyOptional({
    description: 'Employee phone number',
    example: '081234567890',
    maxLength: 20,
    nullable: true,
    type: String,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string | null;
}
