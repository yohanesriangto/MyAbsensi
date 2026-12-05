import { ApiProperty } from '@nestjs/swagger';

import { EmployeeResponseDto } from './employee-response.dto.js';

export class PaginationMetaDto {
  @ApiProperty({
    example: 1,
  })
  page: number;

  @ApiProperty({
    example: 10,
  })
  limit: number;

  @ApiProperty({
    example: 4,
  })
  total: number;

  @ApiProperty({
    example: 1,
  })
  totalPages: number;
}

export class EmployeeListResponseDto {
  @ApiProperty({
    type: [EmployeeResponseDto],
  })
  data: EmployeeResponseDto[];

  @ApiProperty({
    type: () => PaginationMetaDto,
  })
  meta: PaginationMetaDto;
}
