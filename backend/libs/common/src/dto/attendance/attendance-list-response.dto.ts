import { ApiProperty } from '@nestjs/swagger';

import { AttendanceResponseDto } from './attendance-response.dto.js';

import { AttendanceWithEmployeeResponseDto } from './attendance-with-employee-response.dto.js';

import { PaginationMetaDto } from '../employee/employee-list-response.dto.js';

export class MyAttendanceListResponseDto {
  @ApiProperty({
    type: [AttendanceResponseDto],
  })
  data: AttendanceResponseDto[];

  @ApiProperty({
    type: () => PaginationMetaDto,
  })
  meta: PaginationMetaDto;
}

export class AttendanceListResponseDto {
  @ApiProperty({
    type: [AttendanceWithEmployeeResponseDto],
  })
  data: AttendanceWithEmployeeResponseDto[];

  @ApiProperty({
    type: () => PaginationMetaDto,
  })
  meta: PaginationMetaDto;
}
