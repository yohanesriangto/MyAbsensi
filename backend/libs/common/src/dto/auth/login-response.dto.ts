import { ApiProperty } from '@nestjs/swagger';

import { UserRole } from '../../enum/user-role-enum.js';

export class LoginUserDto {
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
    type: String,
    example: 'Budi Santoso',
    nullable: true,
  })
  fullName: string | null;
}

export class LoginResponseDto {
  @ApiProperty({
    example: 'Login successful',
  })
  message: string;

  @ApiProperty({
    description: 'JWT access token',
    example: '<JWT_ACCESS_TOKEN>',
  })
  accessToken: string;

  @ApiProperty({
    example: 'Bearer',
  })
  tokenType: string;

  @ApiProperty({
    type: () => LoginUserDto,
  })
  user: LoginUserDto;
}
