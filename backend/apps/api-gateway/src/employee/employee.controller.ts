import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  ParseIntPipe,
  UseGuards,
  BadRequestException,
} from '@nestjs/common';

import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiBody,
  ApiParam,
  ApiExtraModels,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiBadRequestResponse,
  ApiUnauthorizedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiConflictResponse,
  getSchemaPath,
} from '@nestjs/swagger';

import {
  CreateEmployeeDto,
  UpdateEmployeeDto,
  QueryEmployeeDto,
  UserRole,
  EmployeeResponseDto,
  EmployeeDetailResponseDto,
  CreateEmployeeResponseDto,
  EmployeeListResponseDto,
  UpdateEmployeeResponseDto,
  DeactivateEmployeeResponseDto,
  PaginationMetaDto,
} from '@app/common';

import { EmployeeProxyService } from './employee.proxy.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

const employeeExample = {
  id: 1,
  userId: 2,
  employeeId: 'EMP001',
  email: 'budi@worktrack.test',
  fullName: 'Budi Santoso',
  department: 'IT',
  position: 'Software Engineer',
  phone: '081234567890',
  role: 'EMPLOYEE',
  isActive: true,
  createdAt: '2026-12-05T01:00:00.000Z',
  updatedAt: '2026-12-05T01:00:00.000Z',
};

@ApiTags('Employees')
@ApiBearerAuth()
@ApiExtraModels(
  EmployeeResponseDto,
  EmployeeDetailResponseDto,
  CreateEmployeeResponseDto,
  EmployeeListResponseDto,
  UpdateEmployeeResponseDto,
  DeactivateEmployeeResponseDto,
  PaginationMetaDto,
)
@ApiUnauthorizedResponse({
  description: 'Invalid or expired access token',
  schema: {
    example: {
      message: 'Unauthorized',
      statusCode: 401,
    },
  },
})
@ApiForbiddenResponse({
  description: 'HRD account is required',
  schema: {
    example: {
      message: 'You do not have permission to access this resource',
      error: 'Forbidden',
      statusCode: 403,
    },
  },
})
@Controller('employees')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.HRD)
export class EmployeeController {
  constructor(private readonly employeeService: EmployeeProxyService) {}

  @Post()
  @ApiOperation({
    summary: 'Create employee',
    description: 'Create a new employee account and profile.',
  })
  @ApiBody({
    type: CreateEmployeeDto,
  })
  @ApiCreatedResponse({
    description: 'Employee created successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(CreateEmployeeResponseDto),
        },
      ],
      example: {
        message: 'Employee created successfully',
        data: {
          ...employeeExample,
          id: 5,
          userId: 6,
          employeeId: 'EMP005',
          email: 'rudi@worktrack.test',
          fullName: 'Rudi Hartono',
          position: 'Backend Developer',
        },
      },
    },
  })
  create(@Body() dto: CreateEmployeeDto) {
    return this.employeeService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Get all employees',
    description: 'Retrieve employees with pagination, search, and filtering.',
  })
  @ApiOkResponse({
    description: 'Employees retrieved successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(EmployeeListResponseDto),
        },
      ],
      example: {
        data: [employeeExample],
        meta: {
          page: 1,
          limit: 10,
          total: 1,
          totalPages: 1,
        },
      },
    },
  })
  findAll(@Query() query: QueryEmployeeDto) {
    return this.employeeService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get employee detail',
    description: 'Retrieve employee information by primary key.',
  })
  @ApiParam({
    name: 'id',
    description: 'Employee primary key, not NIK',
    example: 1,
    type: Number,
  })
  @ApiOkResponse({
    description: 'Employee retrieved successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(EmployeeDetailResponseDto),
        },
      ],
      example: {
        data: employeeExample,
      },
    },
  })
  findOne(@Param('id', ParseIntPipe) id: number) {
    this.validateId(id);

    return this.employeeService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update employee',
    description: 'Update employee profile, email, password, or account status.',
  })
  @ApiParam({
    name: 'id',
    description: 'Employee primary key',
    example: 1,
    type: Number,
  })
  @ApiBody({
    type: UpdateEmployeeDto,
  })
  @ApiOkResponse({
    description: 'Employee updated successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(UpdateEmployeeResponseDto),
        },
      ],
      example: {
        message: 'Employee updated successfully',
        data: {
          ...employeeExample,
          position: 'Senior Software Engineer',
        },
      },
    },
  })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmployeeDto,
  ) {
    this.validateId(id);

    return this.employeeService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Deactivate employee',
    description:
      'Deactivate employee account without permanently deleting employee and attendance records.',
  })
  @ApiParam({
    name: 'id',
    description: 'Employee primary key',
    example: 1,
    type: Number,
  })
  @ApiOkResponse({
    description: 'Employee deactivated successfully',
    schema: {
      allOf: [
        {
          $ref: getSchemaPath(DeactivateEmployeeResponseDto),
        },
      ],
      example: {
        message: 'Employee deactivated successfully',
        data: {
          ...employeeExample,
          isActive: false,
        },
      },
    },
  })
  deactivate(@Param('id', ParseIntPipe) id: number) {
    this.validateId(id);

    return this.employeeService.deactivate(id);
  }

  private validateId(id: number) {
    if (id <= 0 || !Number.isSafeInteger(id)) {
      throw new BadRequestException('Invalid employee ID');
    }
  }
}
