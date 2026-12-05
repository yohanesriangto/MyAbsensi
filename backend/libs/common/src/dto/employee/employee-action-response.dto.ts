import { ApiProperty } from '@nestjs/swagger';

import { EmployeeResponseDto } from './employee-response.dto.js';

export class EmployeeDetailResponseDto {
  @ApiProperty({
    type: () => EmployeeResponseDto,
  })
  data: EmployeeResponseDto;
}

export class CreateEmployeeResponseDto extends EmployeeDetailResponseDto {
  @ApiProperty({
    example: 'Employee created successfully',
  })
  message: string;
}

export class UpdateEmployeeResponseDto extends EmployeeDetailResponseDto {
  @ApiProperty({
    example: 'Employee updated successfully',
  })
  message: string;
}

export class DeactivateEmployeeResponseDto extends EmployeeDetailResponseDto {
  @ApiProperty({
    example: 'Employee deactivated successfully',
  })
  message: string;
}
