import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({
    description: 'Employee ID (NIK) or email address',
    example: 'EMP001',
    maxLength: 150,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  username: string;

  @ApiProperty({
    description: 'Account password',
    example: 'EmployeeDemo123!',
    maxLength: 72,
    format: 'password',
    writeOnly: true,
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(72)
  password: string;
}
