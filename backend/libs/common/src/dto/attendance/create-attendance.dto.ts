import { IsNotEmpty, IsNumber, Min, Max } from 'class-validator';

import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAttendanceDto {
  @ApiProperty({
    description: 'Employee latitude',
    example: -6.225432,
    minimum: -90,
    maximum: 90,
  })
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() !== '' ? Number(value) : value,
  )
  @IsNotEmpty()
  @IsNumber({
    allowNaN: false,
    allowInfinity: false,
  })
  @Min(-90)
  @Max(90)
  latitude: number;

  @ApiProperty({
    description: 'Employee longitude',
    example: 106.632145,
    minimum: -180,
    maximum: 180,
  })
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() !== '' ? Number(value) : value,
  )
  @IsNotEmpty()
  @IsNumber({
    allowNaN: false,
    allowInfinity: false,
  })
  @Min(-180)
  @Max(180)
  longitude: number;

  @ApiProperty({
    description: 'Location accuracy in meters',
    example: 15,
    minimum: 0,
  })
  @Transform(({ value }) =>
    typeof value === 'string' && value.trim() !== '' ? Number(value) : value,
  )
  @IsNotEmpty()
  @IsNumber({
    allowNaN: false,
    allowInfinity: false,
  })
  @Min(0)
  locationAccuracy: number;
}
